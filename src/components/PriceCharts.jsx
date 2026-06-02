import React, { useState } from 'react';
import { priceIndexData } from '../data/mockRealEstate';
import { TrendingUp, MapPin } from 'lucide-react';

function PriceCharts() {
  const { months, hanoi, hcm, danang } = priceIndexData;
  const [selectedIndex, setSelectedIndex] = useState(5); // Show latest month by default

  // Chart layout specs
  const width = 460;
  const height = 180;
  const paddingLeft = 45;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 30;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  // Max and Min values for Y Axis scaling (fit values from 20 to 85 million/m2)
  const minY = 20;
  const maxY = 85;
  const yRange = maxY - minY;

  const getCoordinates = (data) => {
    return data.map((val, idx) => {
      const x = paddingLeft + (idx / (months.length - 1)) * chartWidth;
      const y = height - paddingBottom - ((val - minY) / yRange) * chartHeight;
      return { x, y, val };
    });
  };

  const ptsHanoi = getCoordinates(hanoi);
  const ptsHcm = getCoordinates(hcm);
  const ptsDanang = getCoordinates(danang);

  // Helper to compile SVG Polyline string
  const compilePath = (points) => {
    return points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  };

  // Compile area fill path (closes path at bottom axis)
  const compileAreaPath = (points) => {
    if (points.length === 0) return '';
    const first = points[0];
    const last = points[points.length - 1];
    const bottomY = height - paddingBottom;
    return `${compilePath(points)} L ${last.x} ${bottomY} L ${first.x} ${bottomY} Z`;
  };

  const activeMonth = months[selectedIndex];

  return (
    <div className="panel-premium space-y-4 w-full">
      {/* Header and overview */}
      <div className="flex justify-between items-center border-b border-slate-800 pb-3 flex-wrap gap-2">
        <div className="text-left">
          <h3 className="text-base font-extrabold text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-indigo-400" />
            Chỉ số Giá Bất Động Sản Việt Nam
          </h3>
          <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider mt-0.5">
            Dữ liệu khảo sát trung bình (Triệu VND / m²)
          </p>
        </div>

        {/* Selected readout display */}
        <div className="flex gap-4 bg-slate-900/60 border border-slate-800 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-300 select-none">
          <div>
            <span className="text-[9px] text-slate-500 block uppercase">Thời điểm</span>
            <span className="text-white">{activeMonth}</span>
          </div>
          <div className="border-r border-slate-800 h-6 shrink-0 align-self-center" />
          <div className="text-emerald-400">
            <span className="text-[9px] text-slate-500 block uppercase">TP.HCM</span>
            <span>{hcm[selectedIndex]} tr/m²</span>
          </div>
          <div className="text-indigo-400">
            <span className="text-[9px] text-slate-500 block uppercase">Hà Nội</span>
            <span>{hanoi[selectedIndex]} tr/m²</span>
          </div>
          <div className="text-amber-400">
            <span className="text-[9px] text-slate-500 block uppercase">Đà Nẵng</span>
            <span>{danang[selectedIndex]} tr/m²</span>
          </div>
        </div>
      </div>

      {/* SVG graph view */}
      <div className="relative w-full flex justify-center py-2 overflow-x-auto scrollbar-none">
        <div className="min-w-[460px] w-full relative">
          <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%" className="overflow-visible select-none">
            {/* Gradients */}
            <defs>
              <linearGradient id="areaHcm" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
              </linearGradient>
              <linearGradient id="areaHanoi" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0" />
              </linearGradient>
              <linearGradient id="areaDanang" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Horizontal Grid guidelines */}
            {[20, 40, 60, 80].map((level) => {
              const y = height - paddingBottom - ((level - minY) / yRange) * chartHeight;
              return (
                <g key={level} stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3">
                  <line x1={paddingLeft} y1={y} x2={width - paddingRight} y2={y} />
                  <text 
                    x={paddingLeft - 8} 
                    y={y + 3} 
                    fill="#64748b" 
                    fontSize="9" 
                    fontWeight="700" 
                    textAnchor="end" 
                    stroke="none"
                  >
                    {level}M
                  </text>
                </g>
              );
            })}

            {/* Area Fills */}
            <path d={compileAreaPath(ptsHcm)} fill="url(#areaHcm)" stroke="none" />
            <path d={compileAreaPath(ptsHanoi)} fill="url(#areaHanoi)" stroke="none" />
            <path d={compileAreaPath(ptsDanang)} fill="url(#areaDanang)" stroke="none" />

            {/* Trend Lines */}
            <path d={compilePath(ptsHcm)} fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
            <path d={compilePath(ptsHanoi)} fill="none" stroke="#6366f1" strokeWidth="3" strokeLinecap="round" />
            <path d={compilePath(ptsDanang)} fill="none" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />

            {/* Vertical crosshair line of selected point */}
            <line
              x1={ptsHcm[selectedIndex].x}
              y1={paddingTop}
              x2={ptsHcm[selectedIndex].x}
              y2={height - paddingBottom}
              stroke="rgba(255,255,255,0.15)"
              strokeWidth="1.5"
              strokeDasharray="2 2"
            />

            {/* Nodes / Dots */}
            {months.map((m, idx) => {
              const isSelected = selectedIndex === idx;
              const r = isSelected ? 6.5 : 4;
              const rHover = isSelected ? 12 : 8;

              return (
                <g key={m} onClick={() => setSelectedIndex(idx)} className="cursor-pointer">
                  {/* Invisible broad hover hitboxes */}
                  <circle cx={ptsHanoi[idx].x} cy={ptsHanoi[idx].y} r={rHover} fill="transparent" />
                  
                  {/* HCM Dots */}
                  <circle cx={ptsHcm[idx].x} cy={ptsHcm[idx].y} r={r} fill="#10b981" stroke="#090d16" strokeWidth={isSelected ? 2 : 1.5} />
                  
                  {/* Hanoi Dots */}
                  <circle cx={ptsHanoi[idx].x} cy={ptsHanoi[idx].y} r={r} fill="#6366f1" stroke="#090d16" strokeWidth={isSelected ? 2 : 1.5} />
                  
                  {/* Danang Dots */}
                  <circle cx={ptsDanang[idx].x} cy={ptsDanang[idx].y} r={r} fill="#f59e0b" stroke="#090d16" strokeWidth={isSelected ? 2 : 1.5} />

                  {/* X Axis Month Labels */}
                  <text
                    x={ptsHcm[idx].x}
                    y={height - paddingBottom + 16}
                    fill={isSelected ? 'white' : '#64748b'}
                    fontSize="9"
                    fontWeight="800"
                    textAnchor="middle"
                  >
                    {m}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* City Labels list */}
      <div className="flex justify-center gap-5 text-[11px] font-bold text-slate-400 border-t border-slate-800/50 pt-2.5">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 block" />
          TP. Hồ Chí Minh
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 block" />
          Hà Nội
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 block" />
          Đà Nẵng
        </span>
      </div>

    </div>
  );
}

export default PriceCharts;
