// ─── Storage / Image Upload ──────────────────────────────────────────────────

/** Respuesta de POST /storage/upload */
export interface UploadImageResponse {
  /** URL de la imagen en tamaño completo (1200x1200 max) */
  fullUrl: string;
  /** URL del thumbnail (400x400) */
  thumbUrl: string;
}
