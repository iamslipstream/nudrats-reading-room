export function Ornament({ mark = "❦", className = "" }: { mark?: string; className?: string }) {
  return (
    <div className={`fleuron my-10 ${className}`}>
      <span className="fleuron-mark text-brass/70">{mark}</span>
    </div>
  );
}
