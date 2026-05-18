export default function ThankYouPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-sec px-4">

      <div
        className="
          max-w-xl
          w-full
          bg-card
          border border-white/10
          rounded-2xl
          p-8
          text-center
          shadow-lg
        "
      >

        <div className="text-6xl mb-5">
          🎉
        </div>

        <h1 className="text-4xl font-bold text-main mb-4">
          Thank You For Your Purchase
        </h1>

        <p className="text-muted text-lg leading-relaxed">
          Your downpayment has been received successfully.
        </p>

        <p className="text-muted mt-3 leading-relaxed">
          Your booking details and purchase information
          have been sent to your email.
        </p>

        <a
          href="/"
          className="
            inline-flex
            items-center
            justify-center

            mt-8

            px-6
            py-3

            rounded-xl

            bg-[rgb(var(--color-primary))]
            text-white
            font-medium

            hover:opacity-90
            transition
          "
        >
          Return Home
        </a>

      </div>

    </div>
  );
}