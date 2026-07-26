function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy - r * Math.sin(rad) };
}

function arcPath(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, startAngle);
  const end = polarToCartesian(cx, cy, r, endAngle);
  const largeArc = Math.abs(startAngle - endAngle) > 180 ? 1 : 0;
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`;
}

function colorForScore(score) {
  if (score < 40) return "#2DD4A7";
  if (score < 70) return "#F5A623";
  return "#FF5D5D";
}

export default function ScoreGauge({ score = 0, verdictLabel = "", size = 220 }) {
  const cx = 120;
  const cy = 118;
  const r = 96;
  const needleAngle = 180 * (1 - score / 100);
  const needleTip = polarToCartesian(cx, cy, r * 0.82, needleAngle);
  const color = colorForScore(score);

  return (
    <div className="flex flex-col items-center" style={{ width: size }}>
      <svg viewBox="0 0 240 140" className="w-full">
        <path d={arcPath(cx, cy, r, 180, 108)} stroke="#2DD4A7" strokeWidth="14" fill="none" strokeLinecap="round" />
        <path d={arcPath(cx, cy, r, 108, 72)} stroke="#F5A623" strokeWidth="14" fill="none" />
        <path d={arcPath(cx, cy, r, 72, 0)} stroke="#FF5D5D" strokeWidth="14" fill="none" strokeLinecap="round" />
        <circle cx={cx} cy={cy} r="6" fill="#EDEFF3" />
        <line
          x1={cx}
          y1={cy}
          x2={needleTip.x}
          y2={needleTip.y}
          stroke="#EDEFF3"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      <div className="-mt-6 flex flex-col items-center">
        <span className="font-mono text-4xl font-bold" style={{ color }}>
          {score}
        </span>
        <span className="text-xs tracking-widest text-mist-400 uppercase mt-1">{verdictLabel}</span>
      </div>
    </div>
  );
}
