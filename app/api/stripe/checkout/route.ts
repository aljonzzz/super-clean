import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";

export async function POST(req: Request) {
  try {
    // PARSE BODY
    const body = await req.json();

    const {
      fullName,
      email,
      phone,
      date,
      location,

      plan,
      price,
      downpayment,
    } = body;

    // VALIDATION
    if (
      !fullName ||
      !email ||
      !phone ||
      !date ||
      !location ||
      !plan ||
      !downpayment
    ) {
      return NextResponse.json(
        {
          error: "Missing required fields",
        },
        {
          status: 400,
        }
      );
    }

    // CREATE STRIPE SESSION
    const session =
      await stripe.checkout.sessions.create({
        payment_method_types: ["card"],

        mode: "payment",

        customer_email: email,

        metadata: {
          fullName,
          email,
          phone,
          date,
          location,

          plan: String(plan),
          price: String(price),
          downpayment: String(downpayment),
        },

        line_items: [
          {
            quantity: 1,

            price_data: {
              currency: "usd",

              unit_amount:
                Math.round(
                  Number(downpayment) * 100
                ),

              product_data: {
                name: `Downpayment - ${plan}`,
              },
            },
          },
        ],

        success_url:
          `${process.env.NEXT_PUBLIC_BASE_URL}/thank-you?session_id={CHECKOUT_SESSION_ID}`,

        cancel_url:
          `${process.env.NEXT_PUBLIC_BASE_URL}/cancel`,
      });

    return NextResponse.json({
      url: session.url,
    });

  } catch (error: any) {

    console.error(
      "STRIPE CHECKOUT ERROR:",
      error
    );

    return NextResponse.json(
      {
        error:
          error?.message ||
          "Internal server error",
      },
      {
        status: 500,
      }
    );
  }
}