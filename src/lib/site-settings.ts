import type { AvailabilityStatus } from "@prisma/client";
import { unstable_cache } from "next/cache";
import { prisma } from "./prisma";

const DEFAULT_SETTINGS = {
  id: "singleton",
  availability: "OPEN" as AvailabilityStatus,
  updatedAt: new Date(),
};

export async function getSiteSettings() {
  try {
    const existing = await prisma.siteSettings.findUnique({ where: { id: "singleton" } });
    if (existing) return existing;

    return prisma.siteSettings.create({
      data: { id: "singleton", availability: "OPEN" },
    });
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export const AVAILABILITY_TAG = "availability";

// Errors are thrown, not returned, so a failed read is never cached.
const readAvailability = unstable_cache(
  async () => {
    const row = await prisma.siteSettings.findUnique({ where: { id: "singleton" } });
    return row?.availability ?? DEFAULT_SETTINGS.availability;
  },
  ["public-availability"],
  { tags: [AVAILABILITY_TAG], revalidate: 3600 },
);

/** Availability for public pages. Cached so visits do not wake the database. */
export async function getPublicAvailability(): Promise<AvailabilityStatus> {
  try {
    return await readAvailability();
  } catch {
    return DEFAULT_SETTINGS.availability;
  }
}
