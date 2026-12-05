import type { NextConfig } from "next";
import path from "path";
import { withPayload } from "@payloadcms/next/withPayload";

const nextConfig: NextConfig = {
  // Silence the "inferred workspace root" warning (there is a lockfile higher up the tree).
  turbopack: { root: path.resolve(".") },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
