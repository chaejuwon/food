export default function OpeningHours({
  today,
  holiday
}: {
  today: string;
  holiday: string;
}) {
  return (
    <div className="p-4 rounded-2xl bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] text-sm text-gray-700">
      <div className="flex items-center gap-2">
        <span>🕒</span>
        <span>영업시간</span>
      </div>

      <div className="mt-2 text-gray-900">
        오늘 {today}
      </div>

      <div className="mt-1 text-xs text-gray-500">
        휴무: {holiday}
      </div>
    </div>
  );
}