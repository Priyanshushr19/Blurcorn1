/**
 * Generates an optimized Cloudinary delivery URL with f_auto, q_auto:good, and responsive width.
 * Leaves non-Cloudinary URLs untouched.
 */
export function getOptimizedImageUrl(url, { width = 800, quality = 'auto:good' } = {}) {
  if (!url || typeof url !== 'string') return '';
  if (!url.includes('res.cloudinary.com') || !url.includes('/upload/')) return url;

  const parts = url.split('/upload/');
  if (parts.length !== 2) return url;

  const transforms = `f_auto,q_${quality},w_${width},c_limit`;
  return `${parts[0]}/upload/${transforms}/${parts[1]}`;
}
