import { NextResponse } from "next/server";
import Stripe from "stripe";

import { stripe } from "@/lib/stripe";
import { transporter } from "@/lib/mailer";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function POST(req: Request) {

  // RAW BODY
  const body = await req.text();

  // STRIPE SIGNATURE
  const sig =
    req.headers.get(
      "stripe-signature"
    ) as string;

  let event: Stripe.Event;

  // VERIFY WEBHOOK
  try {

    event =
      stripe.webhooks.constructEvent(
        body,
        sig,
        process.env
          .STRIPE_WEBHOOK_SECRET!
      );

  } catch (err: any) {

    console.error(
      "❌ WEBHOOK ERROR:"
    );

    console.error(err.message);

    return new NextResponse(
      `Webhook Error: ${err.message}`,
      {
        status: 400,
      }
    );
  }

  console.log(
    "🔥 WEBHOOK HIT:"
  );

  console.log(event.type);

  // PAYMENT SUCCESS
  if (
    event.type ===
    "checkout.session.completed"
  ) {

    const session =
      event.data
        .object as Stripe.Checkout.Session;

    console.log(
      "✅ PAYMENT SUCCESS"
    );

    try {

      console.log(
        "🔥 START DATABASE SAVE"
      );

      // SAVE BOOKING
      const booking =
        await prisma.booking.create({
          data: {

            fullName:
              session.metadata
                ?.fullName || "",

            email:
              session.metadata
                ?.email ||
              session.customer_email ||
              "",

            phone:
              session.metadata
                ?.phone || "",

            location:
              session.metadata
                ?.location || "",

            bookingDate:
              session.metadata?.date
                ? new Date(
                  session.metadata
                    .date
                )
                : new Date(),

            plan:
              session.metadata
                ?.plan || "",

            totalPrice:
              Number(
                session.metadata
                  ?.price || 0
              ),

            downpayment:
              Number(
                session.metadata
                  ?.downpayment || 0
              ),

            stripeSessionId:
              session.id,

            paymentStatus:
              "paid",

            status:
              "upcoming",
          },
        });

      console.log(
        "✅ BOOKING SAVED"
      );

      console.log(booking);

      console.log(
        "📨 SENDING EMAIL..."
      );

      // SEND EMAIL
      await transporter.sendMail({
        from: `"Booking System" <${process.env.GMAIL_USER}>`,

        to:
          session.customer_email ||
          session.metadata?.email,

        subject:
          "Thank You For Your Purchase 🎉",

        html: `
    <div style="
      font-family: Arial, sans-serif;
      max-width: 600px;
      margin: auto;
      padding: 30px;
      background: #ffffff;
      border-radius: 12px;
      border: 1px solid #e5e5e5;
      color: #111827;
      line-height: 1.7;
    ">

      <h1 style="
        color: #16a34a;
        margin-bottom: 10px;
      ">
        Thank You For Your Purchase 🎉
      </h1>

<p style="
  font-size: 16px;
  margin-bottom: 25px;
">
  Hi <strong>${
    session.metadata?.fullName
      ?.split(" ")[0]
  }</strong>, your booking payment has been confirmed successfully.
</p>

      <div style="
        background: #f9fafb;
        padding: 20px;
        border-radius: 10px;
        border: 1px solid #e5e7eb;
      ">

        <h2 style="
          margin-top: 0;
          margin-bottom: 20px;
          font-size: 20px;
        ">
          Booking Details
        </h2>

                <p>
          <strong>Name:</strong>
          ${session.metadata?.fullName}
        </p>

        <p>
          <strong>Phone:</strong>
          ${session.metadata?.phone}
        </p>

                <p>
          <strong>Plan:</strong>
          ${session.metadata?.plan}
        </p>

        <p>
          <strong>Location:</strong>
          ${session.metadata?.location}
        </p>

        <p>
          <strong>Booking Date:</strong>
          ${session.metadata?.date
            ? new Date(
              session.metadata.date
            ).toLocaleDateString(
              "en-US",
              {
                year: "numeric",
                month: "long",
                day: "numeric",
              }
            )
            : "N/A"
          }
        </p>

        <p>
          <strong>Downpayment:</strong>
          $${session.metadata?.downpayment}
        </p>

      </div>

      <p style="
        margin-top: 25px;
      ">
        We will contact you soon regarding your project schedule.
      </p>

      <p>
        Thank you for choosing our services.
      </p>

      <hr style="
        margin: 30px 0;
        border: none;
        border-top: 1px solid #e5e7eb;
      " />

      <p style="
        font-size: 13px;
        color: #6b7280;
      ">
        Booking System © ${new Date().getFullYear()}
      </p>

    </div>
  `,
      });

      console.log(
        "✅ EMAIL SENT"
      );

    } catch (error: any) {

      console.error(
        "❌ DATABASE/EMAIL ERROR:"
      );

      console.error(error);

      console.error(error.message);
    }
  }

  return NextResponse.json({
    received: true,
  });
}

