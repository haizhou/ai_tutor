interface FieldPreviewProps {
  label: string;
  value: string;
}

export function FieldPreview({ label, value }: FieldPreviewProps) {
  return (
    <div className="field">
      <label>{label}</label>
      <div className="list-item">{value}</div>
    </div>
  );
}
