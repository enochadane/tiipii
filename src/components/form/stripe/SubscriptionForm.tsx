import { useOffMarketSearchContext } from "@/context/OffMarketSearchContext";
import React, { useState } from "react";
import Cards from "react-credit-cards-2";
import "react-credit-cards-2/dist/es/styles-compiled.css";

const SubscriptionForm = () => {
  const { options, subtotal, selectedUser } = useOffMarketSearchContext();
  const [cardInfo, setCardInfo] = useState({
    number: "",
    exp_date: "",
    cvc: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: { target: { name: any; value: any } }) => {
    const { name, value } = e.target;
    setCardInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: selectedUser?.email,
          options,
          price: subtotal,
          cardInfo,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        // Handle successful subscription
        alert("Subscription successful!");
      } else {
        // Handle errors
        setError(data.error);
      }
    } catch (error) {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto p-6 bg-white shadow-lg rounded-lg">
      <div className="flex items-center space-x-6 mb-6">
        <div className="">
          <Cards
            number={cardInfo.number}
            name="Cardholder"
            expiry={cardInfo.exp_date}
            cvc={cardInfo.cvc}
          />
        </div>

        <div className="flex-1">
          <form>
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="number"
                  className="flex text-sm font-medium text-gray-700"
                >
                  Card Number
                </label>
                <input
                  type="text"
                  name="number"
                  id="number"
                  placeholder="Card Number"
                  value={cardInfo.number}
                  onChange={handleChange}
                  className="mt-1 block w-full p-3 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 shadow-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="exp_date"
                    className="flex text-sm font-medium text-gray-700"
                  >
                    Expiration Date (MM/YY)
                  </label>
                  <input
                    type="text"
                    name="exp_date"
                    id="exp_date"
                    placeholder="MM/YY"
                    value={cardInfo.exp_date}
                    onChange={handleChange}
                    className="mt-1 block w-full p-3 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 shadow-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cvc"
                    className="flex text-sm font-medium text-gray-700"
                  >
                    CVC
                  </label>
                  <input
                    type="text"
                    name="cvc"
                    id="cvc"
                    placeholder="CVC"
                    value={cardInfo.cvc}
                    onChange={handleChange}
                    className="mt-1 block w-full p-3 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 shadow-sm"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6">
              <button
                type="submit"
                className="w-full bg-primary text-white p-3 rounded-md font-medium hover:bg-gray-800 focus:outline-none"
                disabled={loading}
                onClick={handleSubmit}
              >
                {loading ? "Processing..." : "Subscribe"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionForm;
