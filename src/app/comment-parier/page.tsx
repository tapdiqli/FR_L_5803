import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { HowItWorks } from "@/components/HowItWorks";

export const metadata: Metadata = {
  title: "Comment Parier | Victoresse",
  description:
    "Guide étape par étape pour commencer à parier sur le sport en ligne en France.",
};

export default function CommentParierPage() {
  return (
    <PageShell hideTitle>
      <HowItWorks />
    </PageShell>
  );
}
