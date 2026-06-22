export const BUILDING_ADDRESS = "300 W Liberty";

export function getInitials(username: string, email?: string) {
  const trimmed = username.trim();
  if (trimmed.length >= 2) {
    return trimmed.slice(0, 2).toUpperCase();
  }
  if (trimmed.length === 1) {
    return trimmed.toUpperCase();
  }

  const local = email?.split("@")[0] ?? "";
  if (local.length >= 2) {
    return local.slice(0, 2).toUpperCase();
  }

  return "??";
}

export function getDisplayName(username: string, email?: string) {
  const trimmed = username.trim();
  if (trimmed) {
    return trimmed;
  }

  const local = email?.split("@")[0] ?? "";
  if (local) {
    return local;
  }

  return "Neighbor";
}

export function formatMemberSince(createdAt: string) {
  const date = new Date(createdAt);
  const month = date.toLocaleDateString("en-US", { month: "short" }).toLowerCase();
  const year = date.toLocaleDateString("en-US", { year: "2-digit" });
  return `${month} '${year}`;
}

export function formatProfileAddress() {
  return BUILDING_ADDRESS;
}
