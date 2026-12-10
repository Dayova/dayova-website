import { brandWordmarkLetters } from "./brand-geometry";

export function BrandWordmark() {
  return (
    <svg
      data-header-wordmark
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 710 230"
      width="98"
      height="32"
      fill="currentColor"
    >
      <g transform="translate(-300 0)" fillRule="evenodd">
        {brandWordmarkLetters.map((contours, index) => (
          <path data-header-wordmark-letter key={index} d={contours.join("")} />
        ))}
      </g>
    </svg>
  );
}
