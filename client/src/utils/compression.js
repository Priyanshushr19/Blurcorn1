import imageCompression from 'browser-image-compression';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];

export function validateImageFile(file, maxSizeMB = 15) {
  if (!file) return 'Please select an image file.';
  if (!ALLOWED_TYPES.includes(file.type)) {
    return 'Unsupported format. Please select a JPG, PNG, WebP, or AVIF image.';
  }
  if (file.size > maxSizeMB * 1024 * 1024) {
    return `File is too large. Maximum allowed size is ${maxSizeMB} MB.`;
  }
  return null;
}

export function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB'];
  const idx = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / Math.pow(1024, idx)).toFixed(idx === 0 ? 0 : 1)} ${units[idx]}`;
}

/**
 * Compresses an image client-side before uploading to Cloudinary.
 * Preserves aspect ratio, avoids upscaling, converts to WebP (unless PNG transparency is requested).
 */
export async function compressImageBeforeUpload(
  file,
  { quality = 0.8, maxWidthOrHeight = 1800, preserveTransparency = false } = {}
) {
  const clampedQuality = Math.min(0.9, Math.max(0.6, quality));
  const useWebP = !(preserveTransparency && file.type === 'image/png');

  const options = {
    maxWidthOrHeight,
    initialQuality: clampedQuality,
    useWebWorker: true,
    alwaysKeepResolution: false,
    fileType: useWebP ? 'image/webp' : file.type,
    maxSizeMB: 4,
  };

  const compressedBlob = await imageCompression(file, options);
  const ext = useWebP ? 'webp' : file.name.split('.').pop() || 'png';
  const baseName = file.name.replace(/\.[^.]+$/, '');
  const compressedFile = new File([compressedBlob], `${baseName}.${ext}`, {
    type: compressedBlob.type || (useWebP ? 'image/webp' : file.type),
  });

  const originalSize = file.size;
  const compressedSize = compressedFile.size;
  const savingsBytes = Math.max(0, originalSize - compressedSize);
  const savingsPercent =
    originalSize > 0 ? Math.round(((originalSize - compressedSize) / originalSize) * 100) : 0;

  return {
    file: compressedFile,
    originalSize,
    compressedSize,
    savingsBytes,
    savingsPercent,
  };
}
