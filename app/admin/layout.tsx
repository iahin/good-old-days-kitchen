import type { Metadata } from "next";
import "./office.css";
import "./workspace.css";
import "./order-desk.css";
export const metadata: Metadata = {
  title: "Kitchen office · Good Old Days",
  robots: { index: false, follow: false },
};
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <main className="kitchen-admin">{children}</main>;
}
