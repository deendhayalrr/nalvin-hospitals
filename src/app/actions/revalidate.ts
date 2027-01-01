"use server";

import { revalidatePath } from "next/cache";
import { verifyServerAdminSession } from "@/app/actions/admin-auth";

const DEFAULT_PUBLIC_PATHS = [
  "/",
  "/about",
  "/departments",
  "/treatments",
  "/gallery",
  "/contact",
  "/privacy-policy",
  "/sitemap.xml",
];

/**
 * Revalidates public Next.js routes and shared layout cache after an
 * authorized administrator publishes, updates, or unpublishes CMS content.
 */
export async function revalidatePublicContentAction(
  accessToken: string,
  paths?: string[]
): Promise<{ success: boolean; error?: string }> {
  const auth = await verifyServerAdminSession(accessToken);
  if (!auth.authorized) {
    return { success: false, error: auth.error || "Unauthorized revalidation request." };
  }

  try {
    // Revalidate root layout so shared Header, Footer, Logo, SEO, and CMSProvider refresh immediately
    revalidatePath("/", "layout");

    const targets = paths && paths.length > 0 ? paths : DEFAULT_PUBLIC_PATHS;
    for (const p of targets) {
      revalidatePath(p);
    }
    // Explicitly revalidate dynamic SSG treatment detail routes when publishing full or treatment updates
    if (!paths || paths.length === 0 || paths.includes("/treatments")) {
      revalidatePath("/treatments/[slug]", "page");
    }
    return { success: true };
  } catch (err: unknown) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Failed to revalidate public routes.",
    };
  }
}
