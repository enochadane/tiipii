/* eslint-disable no-unused-vars */
"use client";

import React, { useEffect, useState } from "react";

import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import CheckoutForm from "@/components/form/stripe/CheckoutForm";
import Loading from "@/app/loading";
import { useOffMarketContext } from "@/context/OffMarketContext";

const PaymentForm = () => {
  const { subtotal } = useOffMarketContext();
  const [clientSecret, setClientSecret] = useState("");

  const stripePromise = loadStripe(
    process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
  );

  useEffect(() => {
    const createPaymentIntent = async () => {
      // try {
      //   const response = await fetch("/api/create-payment-intent", {
      //     method: "POST",
      //     headers: {
      //       "Content-Type": "application/json",
      //     },
      //     body: JSON.stringify({
      //       amount: parseInt(subtotal.toString(), 10),
      //     }),
      //   });
      //   const clientSecret = await response.json();
      //   setClientSecret(clientSecret);
      // } catch (error) {
      //   console.log(error);
      // }
    };

    createPaymentIntent();
  }, [subtotal]);

  return (
    <div className="p-4">
      {clientSecret ? (
        <Elements stripe={stripePromise} options={{ clientSecret }}>
          <CheckoutForm />
        </Elements>
      ) : (
        <Loading />
      )}
    </div>
  );
};

export default PaymentForm;
