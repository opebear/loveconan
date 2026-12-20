type Props = { caseName: string; note: string; index: number; total: number };

export default function WatchExtras({ caseName, note, index, total }: Props) {
  return (
    <div className="extras sheet">
      <p><b>Tóm tắt (không tiết lộ):</b> điểm nhấn của hồ sơ này là “{note}”.</p>
      <span>Hồ sơ {index}/{total} · {caseName}</span>
    </div>
  );
}
