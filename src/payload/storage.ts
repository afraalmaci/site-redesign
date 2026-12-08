/**
 * Where uploads live. With BLOB_READ_WRITE_TOKEN set, files go to Vercel Blob
 * (plugin in payload.config.ts) and nothing is written to local disk.
 */
export const blobEnabled = !!process.env.BLOB_READ_WRITE_TOKEN;

/**
 * The local folder for an upload collection. Payload also checks this folder
 * for name clashes, even when files go to Blob: a file already in ./media
 * from local work would make every cloud upload "photo-1.jpg", "photo-2.jpg"…
 * So with Blob on, point it at an empty folder that is never written to.
 */
export function uploadDir(dir: string) {
  return blobEnabled ? `.blob-unused/${dir}` : dir;
}

/** NEXT_PUBLIC_SERVER_URL without a trailing slash ("https://x.app/" would make "api/…" links). */
export const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL?.replace(/\/+$/, "") || undefined;
