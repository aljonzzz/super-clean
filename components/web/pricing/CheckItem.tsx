import React from "react";

const CheckItem = ({ text }: { text: string }) => {
  return (
    <div className="flex items-center gap-2 text-sm text-main">
      <span className="text-[rgb(var(--color-primary))]">✔</span>
      {text}
    </div>
  );
};

export default CheckItem;