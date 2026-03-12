/**
 * Roles de usuario en la plataforma.
 * customer = usuario que compra
 * admin = dueño/administrador de la tienda
 */
export const UserRole = {
  CUSTOMER: "customer",
  ADMIN: "admin",
} as const;

export type UserRole = (typeof UserRole)[keyof typeof UserRole];

/** Labels para UI */
export const USER_ROLE_LABELS: Record<UserRole, string> = {
  [UserRole.CUSTOMER]: "Cliente",
  [UserRole.ADMIN]: "Administrador",
};
