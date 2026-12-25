import { useRef } from "react";
import { useInView } from "motion/react";
// Each pair is a joint on the upper chord of the cantilever bridge.
const joints = [
  108, 98, 84, 65, 40, 55, 67, 77, 85, 89, 90, 90, 90, 89, 85, 77, 67, 55, 40,
  65, 84, 98, 108,
];
export default function Bridge() {
  const bridge = useRef<SVGSVGElement>(null);
  const visible = useInView(bridge, { once: true, amount: 0.3 });
  return (
    <svg
      aria-hidden="true"
      ref={bridge}
      className={visible ? "bridge isVisible" : "bridge"}
      viewBox="0 0 560 205"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
    >
      <defs>
        <linearGradient id="evening" x2="0" y2="1">
          <stop stopColor="#ffb16e" />
          <stop offset="1" stopColor="#fc5826" />
        </linearGradient>
        <pattern
          id="hatch"
          width="4"
          height="4"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(35)"
        >
          <path d="M0 0V4" stroke="#fc8255" strokeWidth="1" />
        </pattern>
      </defs>
      <circle cx="343" cy="83" r="67" fill="url(#evening)" stroke="none" />
      <circle
        cx="343"
        cy="83"
        r="75"
        stroke="#fa8651"
        opacity=".34"
        strokeDasharray="1 4"
      />
      <path
        d="M22 146v-21h18v-10h13v-10h11v23h10v-7h18v-14h7v-9h8v17h24v13h23v-8h26v-5h15v18h14v-6h29v-4h22v6h12v-14h18v-10h9v27h37v-7h25v-13h12v-12h10v19h14v-6h38v12h17V90h14v14h16v-5h11v26h9v-13h17v34Z"
        fill="#142336"
        stroke="none"
      />
      <path
        d="M0 146H560M18 150h145m20 0h170m29 0h158M22 109H38M522 109H540"
        opacity=".52"
      />
      <g fill="#0b111c" strokeLinejoin="round">
        {[126, 434].map((x) => (
          <path key={x} d={`M${x - 5} 40h10l3 93 8 5v8h-32v-8l8-5Z`} />
        ))}
        <path d="M18 110H542V116H18Z" />
        {joints.slice(1).map((y, i) => {
          const x = 38 + i * 22;
          return (
            <path
              key={x}
              fill="none"
              d={`M${x} ${joints[i]}L${x + 22} ${y}V110L${x} ${joints[i]}M${x} 110L${x + 22} ${y}`}
            />
          );
        })}
        <path
          d="M38 108 126 39 214 85 258 90H302L346 85 434 39 522 108"
          strokeWidth="2.2"
          fill="none"
        />
      </g>
      {Array.from({ length: 22 }, (_, i) => (
        <circle
          key={i}
          cx={49 + 22 * i}
          cy="113"
          r="1.35"
          fill="#ffad72"
          stroke="none"
        />
      ))}
      {Array.from({ length: 38 }, (_, i) => (
        <path
          key={i}
          d={`M${41 + ((i * 73) % 429)} ${154 + ((i * 23) % 35)}h${9 + ((i * 11) % 38)}`}
          opacity=".34"
        />
      ))}
      <path d="M297 153h94l-32 42h-39Z" fill="url(#hatch)" stroke="none" />
      <path d="M63 55q6-2 11 5 2-9 12-10m-48 21q5-2 8 3 3-6 9-6m146-31q6-1 10 5 4-9 12-9" />
    </svg>
  );
}
