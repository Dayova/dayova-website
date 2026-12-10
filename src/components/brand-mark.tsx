type BrandMarkProps = {
  className?: string;
};

import { brandPetal } from "./brand-geometry";

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 256 256"
      width="32"
      height="32"
      fill="currentColor"
      className={className}
      data-brand-mark="circle-flower"
    >
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <path key={angle} d={brandPetal} transform={`rotate(${angle} 128 128)`} />
      ))}
    </svg>
  );
}
