import { VEHICLES_DATA } from "@/data/vehicles";

export const WHATSAPP_NUMBER = "254768351483";
export const SITE_ORIGIN = "https://www.edwinkibiraisuzusales.co.ke";

export function normalizePagePath(path?: string): string {
  if (!path) return "/";
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (clean === "/" || clean.includes(".") || clean.includes("#") || clean.includes("?") || clean.endsWith("/")) {
    return clean;
  }
  return `${clean}/`;
}

export function toAbsoluteSiteUrl(pathOrUrl?: string): string {
  if (!pathOrUrl) return `${SITE_ORIGIN}/`;
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }
  const clean = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_ORIGIN}${clean}`;
}

export interface WhatsAppUrlOptions {
  message: string;
  pagePath?: string;
  productTitle?: string;
  imagePath?: string;
}

export function buildWhatsAppUrl({
  message,
  pagePath,
  productTitle,
  imagePath,
}: WhatsAppUrlOptions): string {
  const normalizedPath = normalizePagePath(pagePath);
  const fullPageUrl = normalizedPath.startsWith("http")
    ? normalizedPath
    : `${SITE_ORIGIN}${normalizedPath}`;

  const lines = [message.trim()];

  if (productTitle) {
    lines.push(`Product: ${productTitle}`);
  }
  lines.push(`Page Link: ${fullPageUrl}`);
  if (imagePath) {
    lines.push(`Product Image: ${toAbsoluteSiteUrl(imagePath)}`);
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

/**
 * Resolves known vehicle title and hero image if a pathname belongs to /vehicles/[model]/.
 */
export function resolveProductFromPath(pathname?: string | null): {
  productTitle?: string;
  imagePath?: string;
  normalizedPath: string;
} {
  const clean = normalizePagePath(pathname || "/");
  const match = clean.match(/^\/vehicles\/([^/]+)\/?$/);
  if (match) {
    const slug = match[1];
    const vehicle = VEHICLES_DATA[slug];
    if (vehicle) {
      return {
        productTitle: `Isuzu ${vehicle.title}`,
        imagePath: vehicle.heroImage,
        normalizedPath: `/vehicles/${vehicle.id}/`,
      };
    }
  }
  return { normalizedPath: clean };
}
