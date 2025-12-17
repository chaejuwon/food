export default function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-4 rounded-2xl bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
      <span className="text-xs text-gray-500">{label}</span>
      <div className="mt-1">{value}</div>
    </div>
  );
}