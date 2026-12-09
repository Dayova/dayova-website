import type { Metadata } from "next";
import { homeShareMetadata } from "@/lib/seo";
import Home, { metadata as homepageMetadata } from "../../page";

export const metadata: Metadata = {
  ...homepageMetadata,
  ...homeShareMetadata("dark"),
};

export default Home;
