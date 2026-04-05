export const USER_PUBLIC_SELECT = {
  id: true,
  name: true,
  email: true,
  role: true,
  isActive: true,
  createdAt: true,
  updatedAt: true
} as const;

export const RECORD_CREATOR_SELECT = {
  id: true,
  name: true,
  email: true,
  role: true
} as const;