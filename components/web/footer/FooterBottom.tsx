import React from "react";

const FooterBottom: React.FC = () => {
  return (
    <div className="border-t border-[rgb(var(--color-border))] mt-10 pt-6 text-center text-sm text-muted">
      © {new Date().getFullYear()} Super Clean Services. All rights reserved.
    </div>
  );
};

export default FooterBottom;