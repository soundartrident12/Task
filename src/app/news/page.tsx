import type { Metadata } from "next";
import NewsPageClient from "@/components/NewsPageClient";

export const metadata: Metadata = {
  title: "News & Press Releases | Sheela by QurHealth",
  description:
    "Announcements, traction, industry recognition, and milestones from QurHealth automating clinical and non-clinical healthcare workflows with Sheela AI.",
};

export default function NewsPage() {
  return <NewsPageClient />;
}
