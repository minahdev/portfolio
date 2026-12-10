/** 6칸 세로 격자선 — 화면에 고정되어 밝은 장 뒤에 깔린다 (검은 장은 덮는다). */
export function GridLines() {
  return (
    <div className="gridlines" aria-hidden="true">
      <div className="wrap gridlines-inner">
        <div className="gridlines-cols">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
