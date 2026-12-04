import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "About",
  description: "About FlipFee — the free marketplace fee & profit calculator for US resellers.",
  alternates: { canonical: "/about" },
};
export default function Layout({ children }: { children: React.ReactNode }) { return children; }