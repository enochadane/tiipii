"use client";

import { OffMarketContextWrapper } from "@/context/OffMarketContext";
import React from "react";

export default function OffMarketLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <OffMarketContextWrapper>{children}</OffMarketContextWrapper>
    </div>
  );
}
