const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const paths = {
  arrow: <path d="M5 19 19 5M5 5h14v14" {...stroke} />,
  close: <path d="M5 5 19 19M5 19 19 5" fill="none" stroke="currentColor" strokeWidth={2} />,
  mail: <path d="M3 5.5h18v13H3zM3.5 6.5 12 13l8.5-6.5" {...stroke} strokeWidth={1.5} />,
  plane: <path d="M2 10 22 2 15 22 11 14 18 6 9 12Z" fill="currentColor" />,
  spark: <path d="M12 0Q12 12 24 12Q12 12 12 24Q12 12 0 12Q12 12 12 0" fill="currentColor" />,
};

export function Icon({ name, className }: { name: keyof typeof paths; className?: string }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24">{paths[name]}</svg>;
}
