interface BrevityMarkProps {
  className?: string;
}

export function BrevityMark({ className = "" }: BrevityMarkProps) {
  return (
    <span className={`brevity-mark ${className}`} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}
