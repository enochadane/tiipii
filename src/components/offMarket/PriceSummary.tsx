import React from "react";

interface PriceSummaryProps {
  subtotal: number;
}

const PriceSummary = ({ subtotal }: PriceSummaryProps) => (
  <div className="mt-4 p-4 bg-gray-100 rounded shadow">
    <h2 className="text-lg font-medium">Price Summary</h2>
    <p className="mt-2">
      Total price for selected neighborhoods: <strong>${subtotal}</strong>
    </p>
  </div>
);

export default PriceSummary;
