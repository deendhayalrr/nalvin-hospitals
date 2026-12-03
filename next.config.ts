import path from "path";
import type { NextConfig } from "next";

// Extract Nalvin Supabase Storage hostname dynamically from environment
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
let dynamicHostname: string | null = null;
if (supabaseUrl && !supabaseUrl.includes("your-project")) {
  try {
    dynamicHostname = new URL(supabaseUrl).hostname;
  } catch {
    // Fallback when URL is not yet configured
  }
}

const remotePatterns: Array<{
  protocol: "https";
  hostname: string;
  pathname: string;
}> = [];

if (dynamicHostname) {
  remotePatterns.push({
    protocol: "https",
    hostname: dynamicHostname,
    pathname: "/storage/v1/object/public/**",
  });
}

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  outputFileTracingRoot: path.resolve(__dirname),
  images: {
    remotePatterns,
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
