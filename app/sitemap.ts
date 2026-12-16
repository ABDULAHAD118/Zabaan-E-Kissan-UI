import type { MetadataRoute } from "next";
import { SITE_URL } from "./i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL }];
}
