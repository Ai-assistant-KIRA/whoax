export const SITE_DOMAIN = "ai-assistant-kira.github.io/redaalaarabi";
export const SITE_URL = `https://${SITE_DOMAIN}`;
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  if (!BASE_PATH || path.startsWith(`${BASE_PATH}/`)) return path;
  return `${BASE_PATH}${path}`;
}
