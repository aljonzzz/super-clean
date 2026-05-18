import React from "react";

type Props = {
  title: string;
  description: string;
  image: string;
};

const ServiceCard: React.FC<Props> = ({ title, description, image }) => {
  return (
    <div
      className="
        group
        transform-gpu
        transition-transform
        duration-200
        delay-75
        ease-out
        rounded-xl
        bg-card
        overflow-hidden

        hover-lift
      "
    >
      {/* Image */}
      <div className="h-44 w-full overflow-hidden relative">
        <img
          src={image}
          alt={title}
          className="
            w-full 
            h-full 
            object-cover 
            transform-gpu
            transition-transform 
            duration-500 
            ease-out 

            md:group-hover:scale-105
          "
        />

        {/* Hover overlay */}
        <div
          className="
            absolute inset-0
            bg-black/0
            transition
            duration-500

            md:group-hover:bg-black/10
          "
        />
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        <h3 className="text-main text-lg font-semibold">{title}</h3>

        <p className="text-muted text-sm leading-relaxed">
          {description}
        </p>

        <button
          className="
            mt-2
            text-sm
            font-medium
            text-[rgb(var(--color-primary))]
            hover:text-[rgb(var(--color-primary-hover))]
            transition
          "
        >
          More Info →
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;