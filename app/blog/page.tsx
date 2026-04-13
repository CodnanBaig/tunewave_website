import type { Metadata } from "next";

import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

export const metadata: Metadata = {
  title: "Blog",
  description: "Latest Tunewave updates, stories, and articles.",
};

export default function BlogPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-[1100px] px-4 pb-20 pt-12 md:px-8 md:pt-16">
        <h1 className="figma-display text-5xl text-white md:text-7xl">Blog</h1>
        <p className="mt-4 max-w-xl text-base text-[rgb(255_255_255/0.86)] md:text-lg">
          Articles and company updates are coming soon.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
