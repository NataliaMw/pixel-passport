"use client";

import dynamic from "next/dynamic";

const Passport = dynamic(() => import("@/components/Passport"), {
  ssr: false,
  loading: () => <div className="h-screen bg-[#060b14]" />,
});

export default function Home() {
  return <Passport />;
}
