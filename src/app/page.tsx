"use client";

import React from "react";

import HomeValueCalculator from "@/components/homeValueCalculator/HomeValueCalculator";

export default function Home() {
  return (
    <div>
      <div className="flex flex-col justify-center mt-32">
        <HomeValueCalculator />
      </div>
    </div>
  );
}
