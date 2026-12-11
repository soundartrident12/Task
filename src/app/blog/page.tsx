import type { Metadata } from "next";
import BlogPageClient from "@/components/BlogPageClient";

export const metadata: Metadata = {
  title: "Healthcare AI Blog & Insights | Sheela by QurHealth",
  description:
    "Stay updated with the latest advancements in conversational AI, patient engagement, and the future of intelligent healthcare solutions.",
};

export default function BlogPage() {
  return <BlogPageClient />;
}
