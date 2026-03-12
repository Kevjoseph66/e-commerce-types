import type { UserRole } from "../enums/user-role.enum";

// ─── User ────────────────────────────────────────────────────────────────────

export interface User {
  id: string;
  firebaseUid: string;
  email: string;
  fullName: string | null;
  phone: string | null;
  role: UserRole;
  fcmToken: string | null;
  createdAt: string;
  updatedAt: string;
}

/** Datos que retorna GET /auth/me y POST /auth/sync */
export interface AuthUser {
  id: string;
  email: string;
  fullName: string | null;
  phone: string | null;
  role: UserRole;
}

/** Payload para POST /auth/sync (primer login) */
export interface SyncUserPayload {
  email: string;
  fullName?: string;
  phone?: string;
}

/** Payload para actualizar perfil */
export interface UpdateProfilePayload {
  fullName?: string;
  phone?: string;
}

// ─── Address ─────────────────────────────────────────────────────────────────

export interface Address {
  id: string;
  userId: string;
  label: string | null;
  recipientName: string;
  phone: string | null;
  state: string;
  city: string;
  addressLine1: string;
  addressLine2: string | null;
  zipCode: string | null;
  isDefault: boolean;
}

/** Payload para crear/actualizar dirección */
export interface CreateAddressPayload {
  label?: string;
  recipientName: string;
  phone?: string;
  state: string;
  city: string;
  addressLine1: string;
  addressLine2?: string;
  zipCode?: string;
  isDefault?: boolean;
}

export type UpdateAddressPayload = Partial<CreateAddressPayload>;

/**
 * Snapshot de dirección guardado en la orden.
 * Se guarda como copia para que no cambie si el usuario edita su dirección después.
 */
export interface ShippingAddressSnapshot {
  recipientName: string;
  phone: string | null;
  state: string;
  city: string;
  addressLine1: string;
  addressLine2: string | null;
  zipCode: string | null;
}
