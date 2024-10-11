"use client";

import { ListingsContextWrapper } from "@/context/ListingsContext";
import React from "react";

export default function ListingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="">
      <ListingsContextWrapper>{children}</ListingsContextWrapper>
    </div>
  );
}
