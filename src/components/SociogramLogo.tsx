import type { SVGProps } from 'react';

export function SociogramLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path
        d="M14.5 12a2.5 2.5 0 1 0-5 0 2.5 2.5 0 1 0 5 0Z"
        className="fill-primary stroke-none"
      />
      <path
        d="M18.81 7.19a9 9 0 1 0-13.62 0"
        className="stroke-primary"
      />
    </svg>
  );
}
