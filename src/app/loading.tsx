"use client";

import { ThreeCircles } from "react-loader-spinner";

export default function Loading() {
  return (
    <main className="flex items-center justify-center min-h-screen">
      <ThreeCircles
        height="100"
        width="100"
        color="#1e40af"
        wrapperStyle={{}}
        wrapperClass=""
        visible={true}
        ariaLabel="three-circles-rotating"
        outerCircleColor=""
        innerCircleColor=""
        middleCircleColor=""
      />
    </main>
  );
}
