// ─── Banner ──────────────────────────────────────────────────────────────────

export interface Banner {
  id: string;
  title: string | null;
  imageUrlWeb: string;
  imageUrlMobile: string | null;
  linkUrl: string | null;
  sortOrder: number;
  isActive: boolean;
  startsAt: string | null;
  endsAt: string | null;
}

/** Payload para crear/actualizar banner (Admin) */
export interface CreateBannerPayload {
  title?: string;
  imageUrlWeb: string;
  imageUrlMobile?: string;
  linkUrl?: string;
  sortOrder?: number;
  isActive?: boolean;
  startsAt?: string;
  endsAt?: string;
}

export type UpdateBannerPayload = Partial<CreateBannerPayload>;
