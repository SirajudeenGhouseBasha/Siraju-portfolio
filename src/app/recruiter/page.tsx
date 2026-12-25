import type { Metadata } from "next";
import { PortfolioExperience } from "@/components/PortfolioExperience";
import { RECRUITER_CONTENT, SITE_META } from "@/data/portfolio";

export const metadata: Metadata = {
  title: SITE_META.title,
  description: RECRUITER_CONTENT.description,
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    title: SITE_META.title,
    description: RECRUITER_CONTENT.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_META.title,
    description: RECRUITER_CONTENT.description,
  },
};

export default function RecruiterPage() {
  return <PortfolioExperience variant="recruiter" />;
}
