import { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/posts";
import { VEHICLES_DATA } from "@/data/vehicles";
import { KENYA_LOCATIONS } from "@/data/locations";

const BASE_URL = "https://www.edwinkibiraisuzusales.co.ke";
const TODAY = new Date();

function toAbsImage(img?: string): string | null {
  if (!img) return null;
  if (img.startsWith("http://") || img.startsWith("https://")) return img;
  return `${BASE_URL}${img.startsWith("/") ? img : `/${img}`}`;
}

// Static high-value routes (with trailing slashes matching next.config.ts trailingSlash: true)
const staticRoutes: MetadataRoute.Sitemap = [
  {
    url: `${BASE_URL}/`,
    lastModified: TODAY,
    changeFrequency: "daily",
    priority: 1.0,
  },
  {
    url: `${BASE_URL}/isuzu-prices-kenya/`,
    lastModified: TODAY,
    changeFrequency: "daily",
    priority: 0.98,
  },
  {
    url: `${BASE_URL}/asset-financing/`,
    lastModified: TODAY,
    changeFrequency: "weekly",
    priority: 0.92,
  },
  {
    url: `${BASE_URL}/truck-body-building/`,
    lastModified: TODAY,
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    url: `${BASE_URL}/locations/`,
    lastModified: TODAY,
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    url: `${BASE_URL}/videos/tfs40-double-cab/`,
    lastModified: TODAY,
    changeFrequency: "monthly",
    priority: 0.75,
  },
  {
    url: `${BASE_URL}/vehicles/`,
    lastModified: TODAY,
    changeFrequency: "daily",
    priority: 0.95,
  },
  {
    url: `${BASE_URL}/vehicles/d-max/`,
    lastModified: TODAY,
    changeFrequency: "daily",
    priority: 0.95,
  },
  {
    url: `${BASE_URL}/vehicles/mu-x/`,
    lastModified: TODAY,
    changeFrequency: "daily",
    priority: 0.95,
  },
  {
    url: `${BASE_URL}/trucks/`,
    lastModified: TODAY,
    changeFrequency: "daily",
    priority: 0.95,
  },
  {
    url: `${BASE_URL}/buses/`,
    lastModified: TODAY,
    changeFrequency: "daily",
    priority: 0.95,
  },
  {
    url: `${BASE_URL}/blog/`,
    lastModified: TODAY,
    changeFrequency: "daily",
    priority: 0.9,
  },
  {
    url: `${BASE_URL}/fleet-sales/`,
    lastModified: TODAY,
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    url: `${BASE_URL}/get-quote/`,
    lastModified: TODAY,
    changeFrequency: "monthly",
    priority: 0.85,
  },
  {
    url: `${BASE_URL}/book-test-drive/`,
    lastModified: TODAY,
    changeFrequency: "monthly",
    priority: 0.85,
  },
  {
    url: `${BASE_URL}/loan-calculator/`,
    lastModified: TODAY,
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    url: `${BASE_URL}/ultimate-isuzu-guide/`,
    lastModified: TODAY,
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    url: `${BASE_URL}/about/`,
    lastModified: TODAY,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${BASE_URL}/contact/`,
    lastModified: TODAY,
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    url: `${BASE_URL}/faq/`,
    lastModified: TODAY,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${BASE_URL}/privacy/`,
    lastModified: TODAY,
    changeFrequency: "yearly",
    priority: 0.3,
  },
  {
    url: `${BASE_URL}/terms/`,
    lastModified: TODAY,
    changeFrequency: "yearly",
    priority: 0.3,
  },
];

// Regional Kenya Location Hubs
const locationRoutes: MetadataRoute.Sitemap = Object.keys(KENYA_LOCATIONS).map((city) => ({
  url: `${BASE_URL}/locations/${city}/`,
  lastModified: TODAY,
  changeFrequency: "weekly" as const,
  priority: 0.88,
}));

// Dynamically generate all 29 verified Isuzu vehicle model pages with product images
const vehicleModelRoutes: MetadataRoute.Sitemap = Object.entries(VEHICLES_DATA).map(([model, data]) => {
  const images = Array.from(
    new Set(
      [data.heroImage, ...(data.gallery || [])]
        .map(toAbsImage)
        .filter((u): u is string => Boolean(u))
    )
  ).slice(0, 10);

  return {
    url: `${BASE_URL}/vehicles/${model}/`,
    lastModified: TODAY,
    changeFrequency: "weekly" as const,
    priority: 0.9,
    ...(images.length > 0 ? { images } : {}),
  };
});

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Directly map all statically defined blog posts with valid trailing slashes
  const blogRoutes: MetadataRoute.Sitemap = (BLOG_POSTS || []).map((post) => {
    let modDate = TODAY;
    if (post.date) {
      const parsed = new Date(post.date);
      if (!isNaN(parsed.getTime())) modDate = parsed;
    }
    const postImg = toAbsImage(post.image);
    return {
      url: `${BASE_URL}/blog/${post.slug}/`,
      lastModified: modDate,
      changeFrequency: "weekly" as const,
      priority: 0.85,
      ...(postImg ? { images: [postImg] } : {}),
    };
  });

  return [...staticRoutes, ...locationRoutes, ...vehicleModelRoutes, ...blogRoutes];
}
