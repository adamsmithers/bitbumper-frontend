import React from "react";
export default function Logo({ size = 22 }) {
  return (
    <div className="flex items-center gap-2">
      <img src="/brand/logo-mark.svg?v=4" alt="The Bit Bumper" width={size} height={size} />
      <span className="font-semibold tracking-tight">The Bit Bumper</span>
    </div>
  );
}
