import type { Metadata } from "next";
import { AdminPanel } from "@/app/admin/AdminPanel";

export const metadata: Metadata = {
  title: "Ativos",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return <AdminPanel />;
}
