export type UserInfo = {
  id?: number;
  username?: string;
  phone?: string;
  avatar?: string;
};

const USER_STORAGE_KEY = "user";

export function getStoredUser(): UserInfo | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as UserInfo;
    return parsed;
  } catch {
    localStorage.removeItem(USER_STORAGE_KEY);
    return null;
  }
}

export function setStoredUser(user: UserInfo) {
  if (typeof window === "undefined") return;
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
}

export function clearStoredUser() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(USER_STORAGE_KEY);
}

export function isLoggedIn() {
  return getStoredUser() !== null;
}