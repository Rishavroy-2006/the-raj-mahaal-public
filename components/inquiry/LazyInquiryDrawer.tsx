"use client";

import dynamic from "next/dynamic";
import { useInquiryDrawer } from "@/components/inquiry/InquiryContext";

const InquiryDrawer = dynamic(
  () => import("@/components/inquiry/InquiryDrawer").then((mod) => mod.InquiryDrawer),
  { ssr: false }
);

export function LazyInquiryDrawer() {
  const { isOpen } = useInquiryDrawer();
  if (!isOpen) return null;
  return <InquiryDrawer />;
}
