import type { Metadata } from "next";

export function generateMetadata({ params }: { params: { gym: string } }): Metadata {
  return { manifest: `/app-gym/${params.gym.replace(/[^a-z0-9-]/g, "")}/manifest.webmanifest` };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
