// Inspiration photos from phones are often 3–8MB, and the site's host rejects any
// upload over about 4.5MB before our code sees it. So big photos are scaled down in
// the browser first: longest side 2400px, JPEG. Small photos, GIFs (may be animated)
// and anything the browser can't open (e.g. HEIC outside Safari) go up unchanged,
// so this can only ever help an upload, never block one.

export const SHRINK_ABOVE_BYTES = 1.5 * 1024 * 1024;
export const MAX_EDGE_PX = 2400;
const JPEG_QUALITY = 0.85;

/** The scaled size for a photo, keeping its shape. Never scales up. */
export function fitWithin(width: number, height: number, maxEdge = MAX_EDGE_PX) {
  const scale = Math.min(1, maxEdge / Math.max(width, height));
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
}

/** True when a file is worth trying to shrink. */
export function shouldShrink(file: { size: number; type: string }) {
  return file.size > SHRINK_ABOVE_BYTES && file.type !== "image/gif";
}

/** "IMG_1234.HEIC" → "IMG_1234.jpg" */
export function jpegName(name: string) {
  const base = name.replace(/\.[^./\\]+$/, "") || "photo";
  return `${base}.jpg`;
}

export async function shrinkPhoto(file: File): Promise<File> {
  if (typeof window === "undefined" || !shouldShrink(file)) return file;
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const { width, height } = fitWithin(bitmap.width, bitmap.height);
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) { bitmap.close(); return file; }
    context.drawImage(bitmap, 0, 0, width, height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", JPEG_QUALITY));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], jpegName(file.name), { type: "image/jpeg", lastModified: file.lastModified });
  } catch {
    return file;
  }
}
