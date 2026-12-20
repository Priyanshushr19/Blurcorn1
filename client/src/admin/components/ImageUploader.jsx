import { useState, useRef } from 'react';
import { UploadCloud, Loader2, Trash2, CheckCircle2, Image as ImageIcon } from 'lucide-react';
import { adminService } from '../../services/adminService';
import {
  validateImageFile,
  compressImageBeforeUpload,
  formatBytes,
} from '../../utils/compression';
import { getOptimizedImageUrl } from '../../utils/cloudinary';

/**
 * Reusable Cloudinary Image Uploader with client-side WebP compression.
 * Shows actual original size, compressed size, % reduction, previews, and upload progress.
 */
export default function ImageUploader({
  value,
  onChange,
  folder = 'bluecorn/products',
  label = 'Upload Image',
  preserveTransparency = false,
}) {
  const inputRef = useRef(null);
  const [quality, setQuality] = useState(0.8);
  const [pending, setPending] = useState(null); // { originalFile, originalPreview, compressedFile, compressedPreview, originalSize, compressedSize, savingsPercent }
  const [compressing, setCompressing] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');

  const handleFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = '';

    const validationError = validateImageFile(file);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError('');
    setCompressing(true);
    try {
      const originalPreview = URL.createObjectURL(file);
      const result = await compressImageBeforeUpload(file, {
        quality,
        maxWidthOrHeight: 1800,
        preserveTransparency,
      });
      const compressedPreview = URL.createObjectURL(result.file);

      setPending({
        originalFile: file,
        originalPreview,
        compressedFile: result.file,
        compressedPreview,
        originalSize: result.originalSize,
        compressedSize: result.compressedSize,
        savingsPercent: result.savingsPercent,
      });
    } catch (err) {
      setError(err.message || 'Image compression failed.');
    } finally {
      setCompressing(false);
    }
  };

  const handleQualityChange = async (nextQuality) => {
    setQuality(nextQuality);
    if (!pending?.originalFile) return;

    setCompressing(true);
    try {
      const result = await compressImageBeforeUpload(pending.originalFile, {
        quality: nextQuality,
        maxWidthOrHeight: 1800,
        preserveTransparency,
      });
      if (pending.compressedPreview) URL.revokeObjectURL(pending.compressedPreview);
      setPending((prev) => ({
        ...prev,
        compressedFile: result.file,
        compressedPreview: URL.createObjectURL(result.file),
        compressedSize: result.compressedSize,
        savingsPercent: result.savingsPercent,
      }));
    } catch {
      // keep previous preview
    } finally {
      setCompressing(false);
    }
  };

  const handleUpload = async () => {
    if (!pending?.compressedFile) return;
    setUploading(true);
    setProgress(0);
    setError('');
    try {
      const uploaded = await adminService.uploadImage(
        pending.compressedFile,
        folder,
        (evt) => {
          if (evt.total) {
            setProgress(Math.round((evt.loaded * 100) / evt.total));
          }
        }
      );
      onChange(uploaded);
      if (pending.originalPreview) URL.revokeObjectURL(pending.originalPreview);
      if (pending.compressedPreview) URL.revokeObjectURL(pending.compressedPreview);
      setPending(null);
      setProgress(100);
    } catch (err) {
      setError(err.message || 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleCancelPending = () => {
    if (pending?.originalPreview) URL.revokeObjectURL(pending.originalPreview);
    if (pending?.compressedPreview) URL.revokeObjectURL(pending.compressedPreview);
    setPending(null);
    setProgress(0);
    setError('');
  };

  return (
    <div className="space-y-3 rounded-2xl border border-forest/15 bg-cream/60 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
          {label}
        </span>
        <label className="flex items-center gap-2 text-[11px] text-bark/70">
          <span>Quality: {Math.round(quality * 100)}%</span>
          <input
            type="range"
            min="0.6"
            max="0.9"
            step="0.05"
            value={quality}
            onChange={(e) => handleQualityChange(parseFloat(e.target.value))}
            className="h-1.5 w-20 accent-forest"
          />
        </label>
      </div>

      {/* Existing uploaded image */}
      {value?.url && !pending && (
        <div className="flex items-center gap-4 rounded-xl border border-forest/10 bg-ivory p-3">
          <img
            src={getOptimizedImageUrl(value.url, { width: 200 })}
            alt={value.alt || 'Uploaded preview'}
            className="h-16 w-16 rounded-lg object-cover"
          />
          <div className="min-w-0 flex-1 text-xs">
            <p className="flex items-center gap-1.5 font-medium text-forest">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" /> Uploaded to Cloudinary
            </p>
            <p className="mt-0.5 truncate text-bark/60">
              {value.format ? value.format.toUpperCase() : 'IMG'}
              {value.width && value.height ? ` · ${value.width}×${value.height}` : ''}
              {value.bytes ? ` · ${formatBytes(value.bytes)}` : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onChange({ url: '', publicId: '' })}
            className="rounded-lg p-2 text-red-600 transition-colors hover:bg-red-50"
            title="Remove image"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Pending Compression Comparison UI */}
      {pending && (
        <div className="space-y-3 rounded-xl border border-gold/40 bg-ivory p-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-bark/60">
                Original ({formatBytes(pending.originalSize)})
              </p>
              <img
                src={pending.originalPreview}
                alt="Original preview"
                className="aspect-[4/3] w-full rounded-lg border border-forest/10 object-cover"
              />
            </div>
            <div>
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-forest">
                Compressed ({formatBytes(pending.compressedSize)})
              </p>
              <img
                src={pending.compressedPreview}
                alt="Compressed preview"
                className="aspect-[4/3] w-full rounded-lg border border-gold/40 object-cover"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-sage/20 px-3 py-2 text-xs text-forest">
            <span>
              Actual reduction:{' '}
              <strong>
                {pending.savingsPercent >= 0 ? `${pending.savingsPercent}% smaller` : '0%'}
              </strong>
            </span>
            <span className="text-bark/70">
              {formatBytes(pending.originalSize)} → {formatBytes(pending.compressedSize)}
            </span>
          </div>

          {uploading && (
            <div className="space-y-1">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-forest/10">
                <div
                  className="h-full rounded-full bg-forest transition-all duration-200"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-right text-[11px] text-bark/60">Uploading... {progress}%</p>
            </div>
          )}

          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleUpload}
              disabled={uploading || compressing}
              className="btn-primary flex-1 py-2 text-xs"
            >
              {uploading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <UploadCloud className="h-3.5 w-3.5" />
                  Upload Compressed Image
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleCancelPending}
              disabled={uploading}
              className="btn-outline py-2 text-xs"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Drop / Select trigger */}
      {!pending && (
        <div className="flex items-center gap-3">
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            onChange={handleFileSelect}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={compressing}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-forest/25 bg-ivory px-4 py-3 text-xs font-medium text-forest transition-colors hover:border-forest hover:bg-forest/5"
          >
            {compressing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Compressing image...
              </>
            ) : (
              <>
                <ImageIcon className="h-4 w-4 text-gold-dark" />
                {value?.url ? 'Replace Image (auto-compresses to WebP)' : 'Select Image (auto-compresses to WebP)'}
              </>
            )}
          </button>
        </div>
      )}

      {error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>
      )}
    </div>
  );
}
