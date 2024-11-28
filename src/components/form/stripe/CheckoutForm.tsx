/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import {
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import ContinueButton from "@components/form/ContinueButton";

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();

  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<null | string>(null);

  const handleSubmit = async () => {
    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/payment/success`,
      },
    });

    if (error) {
      setErrorMessage(error.message as string);
    }

    setIsProcessing(false);
  };

  return (
    <div>
      <PaymentElement />
      <ContinueButton
        onClick={handleSubmit}
        disabled={isProcessing}
        text={isProcessing ? "Processing..." : "Pay now"}
      />
    </div>
  );
};

export default CheckoutForm;
