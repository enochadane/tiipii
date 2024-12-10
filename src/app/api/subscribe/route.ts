import { NextRequest } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.NEXT_PUBLIC_STRIPE_SECRET_KEY!);

export async function POST(request: NextRequest) {
  try {
    const { email, cities, price, cardInfo } = await request.json();
    const expMonth = parseInt(cardInfo.exp_date.slice(0, 2), 10);
    const expYear = parseInt(`20${cardInfo.exp_date.slice(2)}`, 10);

    console.log(email, cities, price, cardInfo, "post data");

    // Step 1: Create a customer
    const customers = await stripe.customers.list({
      email,
      limit: 1, // Limit the search to 1 customer
    });

    let customer;

    if (customers.data.length > 0) {
      // If the customer exists, use the existing customer
      customer = customers.data[0];
      console.log("Existing customer found:", customer);
    } else {
      // If no customer exists, create a new customer
      customer = await stripe.customers.create({
        email,
        metadata: { cities: JSON.stringify(cities) },
      });
      console.log("New customer created:", customer);
    }

    // Step 2: Create a payment method
    const paymentMethod = await stripe.paymentMethods.create({
      type: "card",
      card: {
        number: cardInfo.number,
        exp_month: expMonth,
        exp_year: expYear,
        cvc: cardInfo.cvc,
      },
    });

    console.log(expMonth, expYear, paymentMethod, "payment method");

    // Attach payment method to customer
    // await stripe.paymentMethods.attach(paymentMethod.id, {
    //   customer: customer.id,
    // });

    // Set payment method as default
    // await stripe.customers.update(customer.id, {
    //   invoice_settings: {
    //     default_payment_method: paymentMethod.id,
    //   },
    // });

    // Step 3: Create a price
    // const stripePrice = await stripe.prices.create({
    //   unit_amount: price,
    //   currency: "usd",
    //   recurring: { interval: "month" },
    //   product_data: { name: `Subscription for ${cities}` },
    // });

    // Step 4: Create a subscription
    // const subscription = await stripe.subscriptions.create({
    //   customer: customer.id,
    //   items: [{ price: stripePrice.id }],
    //   metadata: {
    //     offMarket: true,
    //     offMarketRegions: cities,
    //   },
    // });

    // return new Response(JSON.stringify({ subscriptionId: subscription.id }), {
    //   status: 200,
    // });
  } catch (error) {
    console.error("Error creating subscription:", error);
    return new Response(JSON.stringify({ error: (error as Error).message }), {
      status: 400,
    });
  }
}
