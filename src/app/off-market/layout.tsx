"use client";

import { OffMarketContextSearchWrapper } from "@/context/OffMarketSearchContext";
import React from "react";

export default function OffMarketLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <OffMarketContextSearchWrapper>{children}</OffMarketContextSearchWrapper>
    </div>
  );
}
