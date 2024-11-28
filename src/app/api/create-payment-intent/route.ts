import { NextResponse, NextRequest } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.NEXT_PUBLIC_STRIPE_SECRET_KEY!, {
  typescript: true,
});

export async function POST(req: NextRequest) {
  const data = await req.json();
  const { amount: total } = data;
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Number(total) * 100,
      currency: "USD",
      automatic_payment_methods: {
        enabled: true,
      },
    });

    return new NextResponse(JSON.stringify(paymentIntent.client_secret), {
      status: 200,
    });
  } catch (error: any) {
    return new NextResponse(error, {
      status: 400,
    });
  }
}
