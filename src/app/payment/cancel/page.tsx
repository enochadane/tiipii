"use client";

import Link from "next/link";

const CancelPage = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-red-200">
      <h1 className="text-4xl font-bold text-red-800 mb-4">Payment Canceled</h1>
      <p className="text-lg text-red-700 mb-6">
        Your payment was canceled. If you have any questions, please contact
        support.
      </p>
      <Link
        href="/off-market"
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Go back to home
      </Link>
    </div>
  );
};

export default CancelPage;
