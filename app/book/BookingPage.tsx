// BookingPage.tsx
"use client";

import { useSearchParams, useRouter } from "next/navigation";
import BookingSummary from "./BookingSummary";
import BookingForm from "./BookingForm";

export default function BookingPage() {
  const params = useSearchParams();
  const router = useRouter();

  const plan = params.get("plan") || "";
  const price = params.get("price") || "";
  const downpayment = params.get("downpayment") || "";

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-sec px-4 py-10">

      {/* make overall container wider */}
      <div className="w-full max-w-5xl space-y-6">

        <button
          onClick={() => {
            if (window.history.length > 1) {
              router.back();
            } else {
              router.push("/");
            }
          }}
          className="text-sm text-primary hover:underline"
        >
          ← Back
        </button>

        <h1 className="text-3xl font-bold text-center text-main">
          Down Payment
        </h1>

        <div className="flex flex-col lg:flex-row gap-10">

          {/* summary */}
          <div className="lg:w-[40%]">
            <BookingSummary
              plan={plan}
              price={price}
              downpayment={downpayment}
            />
          </div>

          {/* wider form */}
          <div className="lg:w-[60%]">
            <BookingForm
              plan={plan}
              price={price}
              downpayment={downpayment}
            />
          </div>

        </div>

      </div>
    </div>
  );
}