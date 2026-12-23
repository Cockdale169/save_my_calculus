import React, { useState, useRef } from 'react';
import { MathText } from '../components/MathText';
import { useI18n } from '../store/i18n';

type MethodMode = 'washer' | 'shell';

const STEP_LABELS_ZH: Record<MethodMode, string[]> = {
  washer: [
    '步驟 1：看 2D 夾層區域與旋轉軸',
    '步驟 2：繞 x 軸 3D 旋轉掃出空心體',
    '步驟 3：抽出單片「墊片」（外圓 − 內圓）',
    '步驟 4：堆疊 n 片墊片積分求體積',
  ],
  shell: [
    '步驟 1：看 2D 區域與平行 y 軸細條',
    '步驟 2：繞 y 軸掃出薄壁空心圓筒',
    '步驟 3：剪開圓筒「攤平」成長方體薄板！',
    '步驟 4：洋蔥式套疊 n 層柱殼積分',
  ],
};

const STEP_LABELS_EN: Record<MethodMode, string[]> = {
  washer: [
    'Step 1: 2D Region & Rotation Axis',
    'Step 2: Revolve Around x-axis (Hollow 3D Solid)',
    'Step 3: Isolate One Washer (Outer − Inner Disk)',
    'Step 4: Stack n Washers & Integrate',
  ],
  shell: [
    'Step 1: 2D Region & Vertical Strip Parallel to y-axis',
    'Step 2: Revolve Around y-axis (Thin Hollow Cylinder)',
    'Step 3: Cut & Unroll Shell into a Flat Slab!',
    'Step 4: Nest n Concentric Shells & Integrate',
  ],
};

export const Volume3DLab: React.FC = () => {
  const { lang } = useI18n();
  const isEn = lang === 'en';

  const [mode, setMode] = useState<MethodMode>('washer');
  const [step, setStep] = useState<number>(3); // 1..4
  const [sweepDeg, setSweepDeg] = useState<number>(300);
  const [slices, setSlices] = useState<number>(10);
  const [focusIdx, setFocusIdx] = useState<number>(5);
  const [yaw, setYaw] = useState<number>(0.55);
  const [pitch, setPitch] = useState<number>(0.38);

  const dragging = useRef<{ active: boolean; lastX: number; lastY: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
  });

  const W = 430;
  const H = 300;

  // 3D projection: x right, y depth, z up
  const project = (x: number, y: number, z: number, cx0 = 0.5, scale = 95) => {
    const cx = x - cx0;
    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);
    const x1 = cx * cy - y * sy;
    const y1 = cx * sy + y * cy;
    const z2 = y1 * sp + z * cp;
    return {
      sx: W / 2 + x1 * scale,
      sy: H / 2 + 12 - z2 * scale,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    dragging.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragging.current.active) return;
    const dx = e.clientX - dragging.current.lastX;
    const dy = e.clientY - dragging.current.lastY;
    dragging.current.lastX = e.clientX;
    dragging.current.lastY = e.clientY;
    setYaw((prev) => prev + dx * 0.01);
    setPitch((prev) => Math.max(-1.1, Math.min(1.2, prev + dy * 0.01)));
  };
  const handlePointerUp = () => {
    dragging.current.active = false;
  };

  const clampedFocus = Math.min(focusIdx, slices - 1);
  const effectiveSweep = step === 1 ? 0 : sweepDeg;
  const maxAngle = (effectiveSweep * Math.PI) / 180;

  // Washer preset: y = sqrt(x) (outer R) and y = x^2 (inner r) on [0, 1], rotated around x-axis
  const washerOuter = (x: number) => Math.sqrt(Math.max(0, x));
  const washerInner = (x: number) => x * x;
  const exactWasher = (3 * Math.PI) / 10; // 0.942478

  // Shell preset: y = 2x - x^2 on [0, 2], rotated around y-axis (vertical z-axis in 3D view)
  const shellHeight = (x: number) => Math.max(0, 2 * x - x * x);
  const exactShell = (8 * Math.PI) / 3; // 8.37758

  let approxVol = 0;
  const elements: JSX.Element[] = [];

  if (mode === 'washer') {
    const dx = 1.0 / slices;
    for (let i = 0; i < slices; i++) {
      const xm = (i + 0.5) * dx;
      const R = washerOuter(xm);
      const r = washerInner(xm);
      approxVol += Math.PI * (R * R - r * r) * dx;
    }

    // Axes
    const ax0 = project(-0.2, 0, 0, 0.5, 115);
    const ax1 = project(1.25, 0, 0, 0.5, 115);
    const ay0 = project(0, 0, -0.2, 0.5, 115);
    const ay1 = project(0, 0, 1.2, 0.5, 115);
    elements.push(
      <line key="ax" x1={ax0.sx} y1={ax0.sy} x2={ax1.sx} y2={ax1.sy} stroke="#dc2626" strokeWidth={1.6} strokeDasharray="5 3" />,
      <line key="ay" x1={ay0.sx} y1={ay0.sy} x2={ay1.sx} y2={ay1.sy} stroke="#64748b" strokeWidth={1.2} />,
      <text key="ax-lbl" x={ax1.sx + 4} y={ax1.sy + 4} fontSize={10.5} fill="#dc2626" fontWeight="bold">
        {isEn ? 'x-axis (rotation)' : 'x 軸（旋轉軸）'}
      </text>,
    );

    // 2D region polygon in x-z plane
    const regPts: string[] = [];
    for (let i = 0; i <= 24; i++) {
      const x = i / 24;
      const p = project(x, 0, washerOuter(x), 0.5, 115);
      regPts.push(`${i === 0 ? 'M' : 'L'} ${p.sx.toFixed(1)} ${p.sy.toFixed(1)}`);
    }
    for (let i = 24; i >= 0; i--) {
      const x = i / 24;
      const p = project(x, 0, washerInner(x), 0.5, 115);
      regPts.push(`L ${p.sx.toFixed(1)} ${p.sy.toFixed(1)}`);
    }
    regPts.push('Z');
    elements.push(
      <path key="reg2d" d={regPts.join(' ')} fill="rgba(14, 165, 233, 0.28)" stroke="#0284c7" strokeWidth={1.8} />,
    );

    // 3D Washer rings
    if (step >= 2) {
      const indicesToDraw =
        step === 3 ? [clampedFocus] : Array.from({ length: slices }, (_, k) => k);
      for (const idx of indicesToDraw) {
        const xm = (idx + 0.5) * dx;
        const R = washerOuter(xm);
        const r = washerInner(xm);
        const isFocus = step === 3 || idx === clampedFocus;
        const segs = 32;
        const outerPts: string[] = [];
        const innerPts: string[] = [];
        for (let j = 0; j <= segs; j++) {
          const phi = (maxAngle * j) / segs;
          const pOut = project(xm, R * Math.sin(phi), R * Math.cos(phi), 0.5, 115);
          const pIn = project(xm, r * Math.sin(phi), r * Math.cos(phi), 0.5, 115);
          outerPts.push(`${j === 0 ? 'M' : 'L'} ${pOut.sx.toFixed(1)} ${pOut.sy.toFixed(1)}`);
          innerPts.push(`${j === 0 ? 'M' : 'L'} ${pIn.sx.toFixed(1)} ${pIn.sy.toFixed(1)}`);
        }
        // Annulus fill when closed enough
        if (isFocus && sweepDeg >= 180) {
          const bandPts: string[] = [];
          for (let j = 0; j <= segs; j++) {
            const phi = (maxAngle * j) / segs;
            const pOut = project(xm, R * Math.sin(phi), R * Math.cos(phi), 0.5, 115);
            bandPts.push(`${j === 0 ? 'M' : 'L'} ${pOut.sx.toFixed(1)} ${pOut.sy.toFixed(1)}`);
          }
          for (let j = segs; j >= 0; j--) {
            const phi = (maxAngle * j) / segs;
            const pIn = project(xm, r * Math.sin(phi), r * Math.cos(phi), 0.5, 115);
            bandPts.push(`L ${pIn.sx.toFixed(1)} ${pIn.sy.toFixed(1)}`);
          }
          bandPts.push('Z');
          elements.push(
            <path key={`wband-${idx}`} d={bandPts.join(' ')} fill="rgba(13, 148, 136, 0.34)" stroke="#0f766e" strokeWidth={1.6} />,
          );
        }
        elements.push(
          <path
            key={`wout-${idx}`}
            d={outerPts.join(' ')}
            fill="none"
            stroke={isFocus ? '#0f766e' : 'rgba(15, 92, 138, 0.45)'}
            strokeWidth={isFocus ? 2.2 : 1.1}
          />,
          <path
            key={`win-${idx}`}
            d={innerPts.join(' ')}
            fill="none"
            stroke={isFocus ? '#dc2626' : 'rgba(220, 38, 38, 0.35)'}
            strokeWidth={isFocus ? 2.0 : 1.0}
            strokeDasharray="3 2"
          />,
        );
      }
    }

    // Highlight R and r lines on Step 1 & Step 3
    if (step === 1 || step === 3) {
      const xm = (clampedFocus + 0.5) * dx;
      const pBase = project(xm, 0, 0, 0.5, 115);
      const pIn = project(xm, 0, washerInner(xm), 0.5, 115);
      const pOut = project(xm, 0, washerOuter(xm), 0.5, 115);
      elements.push(
        <line key="r-in" x1={pBase.sx} y1={pBase.sy} x2={pIn.sx} y2={pIn.sy} stroke="#dc2626" strokeWidth={2.5} />,
        <line key="r-out" x1={pIn.sx} y1={pIn.sy} x2={pOut.sx} y2={pOut.sy} stroke="#0f766e" strokeWidth={2.8} />,
        <text key="lbl-R" x={pOut.sx + 6} y={pOut.sy} fontSize={10.5} fill="#0f766e" fontWeight="bold">R = √x</text>,
        <text key="lbl-r" x={pIn.sx + 6} y={pIn.sy + 10} fontSize={10.5} fill="#dc2626" fontWeight="bold">r = x²</text>,
      );
    }
  } else {
    // SHELL MODE: y = 2x - x^2 on [0, 2], rotated around vertical axis (z-axis in 3D, x = radius)
    const dx = 2.0 / slices;
    for (let i = 0; i < slices; i++) {
      const xm = (i + 0.5) * dx;
      approxVol += 2 * Math.PI * xm * shellHeight(xm) * dx;
    }

    // Rotation axis (vertical z-axis = y-axis in 2D)
    const az0 = project(0, 0, -0.15, 0, 62);
    const az1 = project(0, 0, 1.45, 0, 62);
    const ax0 = project(-0.2, 0, 0, 0, 62);
    const ax1 = project(2.35, 0, 0, 0, 62);
    elements.push(
      <line key="sz" x1={az0.sx} y1={az0.sy} x2={az1.sx} y2={az1.sy} stroke="#dc2626" strokeWidth={1.8} strokeDasharray="5 3" />,
      <line key="sx" x1={ax0.sx} y1={ax0.sy} x2={ax1.sx} y2={ax1.sy} stroke="#64748b" strokeWidth={1.2} />,
      <text key="sz-lbl" x={az1.sx + 5} y={az1.sy + 4} fontSize={10.5} fill="#dc2626" fontWeight="bold">
        {isEn ? 'y-axis (rotation)' : 'y 軸（旋轉軸）'}
      </text>,
    );

    // 2D parabola arch in x-z plane
    const archPts: string[] = [];
    for (let i = 0; i <= 28; i++) {
      const x = (2.0 * i) / 28;
      const p = project(x, 0, shellHeight(x), 0, 62);
      archPts.push(`${i === 0 ? 'M' : 'L'} ${p.sx.toFixed(1)} ${p.sy.toFixed(1)}`);
    }
    const pEnd = project(2, 0, 0, 0, 62);
    const pStart = project(0, 0, 0, 0, 62);
    archPts.push(`L ${pEnd.sx.toFixed(1)} ${pEnd.sy.toFixed(1)} L ${pStart.sx.toFixed(1)} ${pStart.sy.toFixed(1)} Z`);
    elements.push(
      <path key="sarch" d={archPts.join(' ')} fill="rgba(14, 165, 233, 0.22)" stroke="#0284c7" strokeWidth={1.8} />,
    );

    if (step === 1) {
      const xm = (clampedFocus + 0.5) * dx;
      const h = shellHeight(xm);
      const p0 = project(xm, 0, 0, 0, 62);
      const p1 = project(xm, 0, h, 0, 62);
      const pAxis = project(0, 0, 0, 0, 62);
      elements.push(
        <line key="srad" x1={pAxis.sx} y1={pAxis.sy} x2={p0.sx} y2={p0.sy} stroke="#d97706" strokeWidth={2.4} />,
        <line key="shgt" x1={p0.sx} y1={p0.sy} x2={p1.sx} y2={p1.sy} stroke="#0f766e" strokeWidth={4} />,
        <text key="srad-t" x={(pAxis.sx + p0.sx) / 2} y={p0.sy + 14} fontSize={10} fill="#b45309" fontWeight="bold">r = x</text>,
        <text key="shgt-t" x={p1.sx + 6} y={(p0.sy + p1.sy) / 2} fontSize={10} fill="#0f766e" fontWeight="bold">h = 2x−x²</text>,
      );
    }

    if (step >= 2) {
      const indicesToDraw =
        step === 2 || step === 3 ? [clampedFocus] : Array.from({ length: slices }, (_, k) => k);
      for (const idx of indicesToDraw) {
        const xm = (idx + 0.5) * dx;
        const h = shellHeight(xm);
        if (h <= 0.02) continue;
        const isFocus = step <= 3 || idx === clampedFocus;
        const segs = 32;
        const topPts: string[] = [];
        const botPts: string[] = [];
        for (let j = 0; j <= segs; j++) {
          const phi = (maxAngle * j) / segs;
          const pTop = project(xm * Math.cos(phi), xm * Math.sin(phi), h, 0, 62);
          const pBot = project(xm * Math.cos(phi), xm * Math.sin(phi), 0, 0, 62);
          topPts.push(`${j === 0 ? 'M' : 'L'} ${pTop.sx.toFixed(1)} ${pTop.sy.toFixed(1)}`);
          botPts.push(`${j === 0 ? 'M' : 'L'} ${pBot.sx.toFixed(1)} ${pBot.sy.toFixed(1)}`);
        }
        // Vertical wall edges
        const pStartBot = project(xm, 0, 0, 0, 62);
        const pStartTop = project(xm, 0, h, 0, 62);
        const pEndBot = project(xm * Math.cos(maxAngle), xm * Math.sin(maxAngle), 0, 0, 62);
        const pEndTop = project(xm * Math.cos(maxAngle), xm * Math.sin(maxAngle), h, 0, 62);

        elements.push(
          <path
            key={`stop-${idx}`}
            d={topPts.join(' ')}
            fill="none"
            stroke={isFocus ? '#0f766e' : 'rgba(15, 92, 138, 0.45)'}
            strokeWidth={isFocus ? 2.3 : 1.1}
          />,
          <path
            key={`sbot-${idx}`}
            d={botPts.join(' ')}
            fill="none"
            stroke={isFocus ? '#0f766e' : 'rgba(15, 92, 138, 0.35)'}
            strokeWidth={isFocus ? 1.8 : 0.9}
            strokeDasharray="3 2"
          />,
          <line
            key={`sw1-${idx}`}
            x1={pStartBot.sx}
            y1={pStartBot.sy}
            x2={pStartTop.sx}
            y2={pStartTop.sy}
            stroke={isFocus ? '#dc2626' : 'rgba(15, 92, 138, 0.35)'}
            strokeWidth={isFocus ? 2.2 : 1}
          />,
          <line
            key={`sw2-${idx}`}
            x1={pEndBot.sx}
            y1={pEndBot.sy}
            x2={pEndTop.sx}
            y2={pEndTop.sy}
            stroke={isFocus ? '#0f766e' : 'rgba(15, 92, 138, 0.35)'}
            strokeWidth={isFocus ? 1.8 : 1}
          />,
        );
      }
    }
  }

  const focusX = mode === 'washer' ? (clampedFocus + 0.5) / slices : ((clampedFocus + 0.5) * 2) / slices;
  const focusH = shellHeight(focusX);
  const stepLabels = isEn ? STEP_LABELS_EN[mode] : STEP_LABELS_ZH[mode];

  return (
    <div className="lab-grid">
      <div className="card">
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.6rem' }}>
          <button
            type="button"
            className={`btn btn-sm ${mode === 'washer' ? 'btn-primary' : ''}`}
            onClick={() => {
              setMode('washer');
              setStep(3);
            }}
          >
            {isEn ? 'Washer Method (Hollow Ring)' : '墊片法（Washer Method）'}
          </button>
          <button
            type="button"
            className={`btn btn-sm ${mode === 'shell' ? 'btn-primary' : ''}`}
            onClick={() => {
              setMode('shell');
              setStep(3);
            }}
          >
            {isEn ? 'Shell Method (Unroll Cylinder)' : '柱殼法（Shell Method）'}
          </button>
        </div>

        {/* Progressive 4-step strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.3rem', marginBottom: '0.6rem' }}>
          {[1, 2, 3, 4].map((s) => (
            <button
              key={s}
              type="button"
              className={`btn btn-sm ${step === s ? 'btn-primary' : ''}`}
              style={{ fontSize: '0.76rem', padding: '0.3rem 0.35rem', justifyContent: 'center' }}
              onClick={() => setStep(s)}
            >
              {isEn ? `Step ${s}` : `步驟 ${s}`}
            </button>
          ))}
        </div>
        <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '0.35rem' }}>
          {stepLabels[step - 1]}
        </div>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          className="svg-adaptive"
          style={{ cursor: 'grab', touchAction: 'none', borderRadius: 10, background: 'var(--surface-alt)' }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          role="img"
          aria-label={isEn ? 'Interactive 3D Washer & Shell Volume Lab' : '3D 墊片法與柱殼法漸進步驟互動圖'}
        >
          {elements}
        </svg>

        {/* Special unrolled flat slab inset for Shell Step 3! */}
        {mode === 'shell' && step === 3 && (
          <div
            style={{
              marginTop: '0.65rem',
              padding: '0.65rem',
              borderRadius: 12,
              background: 'var(--tint-teal)',
              border: '1px solid var(--border)',
            }}
          >
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--tint-teal-text)', marginBottom: '0.35rem' }}>
              {isEn ? '✂️ Cut Along the Red Line & Unroll into a Flat Rectangular Slab:' : '✂️ 沿著紅線剪開並「攤平」成一塊長方體薄板：'}
            </div>
            <svg viewBox="0 0 380 92" width="100%" className="svg-adaptive" role="img" aria-label="柱殼剪開攤平成長方體薄板示意圖">
              <polygon points="36,34 316,34 334,20 54,20" fill="rgba(13,148,136,0.22)" stroke="#0f766e" strokeWidth={1.5} />
              <rect x={36} y={34} width={280} height={38} fill="rgba(13,148,136,0.34)" stroke="#0f766e" strokeWidth={1.8} />
              <polygon points="316,34 334,20 334,58 316,72" fill="rgba(15,92,138,0.28)" stroke="#0f766e" strokeWidth={1.5} />
              <text x={176} y={86} fontSize={10.5} textAnchor="middle" fill="#b45309" fontWeight="bold">
                {isEn ? `Length = Circumference 2πx ≈ ${(2 * Math.PI * focusX).toFixed(2)}` : `長 ＝ 圓周長 2πx ≈ ${(2 * Math.PI * focusX).toFixed(2)}`}
              </text>
              <text x={24} y={56} fontSize={10} textAnchor="middle" fill="#0f766e" fontWeight="bold">h(x)</text>
              <text x={354} y={38} fontSize={10} textAnchor="middle" fill="#dc2626" fontWeight="bold">dx</text>
              <text x={176} y={57} fontSize={11} textAnchor="middle" fill="#0f5c8a" fontWeight="bold">
                dV = (2πx) · h(x) · dx
              </text>
            </svg>
          </div>
        )}

        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.4rem', textAlign: 'center' }}>
          {isEn ? 'Drag to rotate 3D camera · Click Steps 1–4 to walk through the geometry' : '拖曳滑鼠可自由旋轉 3D 視角；點擊上方「步驟 1～4」逐步拆解立體結構'}
        </div>
      </div>

      <div className="card">
        <div className="slider-row">
          <label>
            <span>{isEn ? 'Rotation Sweep Angle' : '旋轉掃描角度'}</span>
            <span>{effectiveSweep}°</span>
          </label>
          <input
            type="range"
            min={30}
            max={360}
            step={15}
            value={sweepDeg}
            onChange={(e) => {
              setSweepDeg(Number(e.target.value));
              if (step === 1) setStep(2);
            }}
          />
        </div>
        <div className="slider-row">
          <label>
            <span>{isEn ? 'Number of Slices / Shells (n)' : '切片／柱殼層數 n'}</span>
            <span>{slices}</span>
          </label>
          <input
            type="range"
            min={4}
            max={20}
            step={1}
            value={slices}
            onChange={(e) => setSlices(Number(e.target.value))}
          />
        </div>
        <div className="slider-row">
          <label>
            <span>{isEn ? 'Highlighted Slice Position' : '檢視第幾片（步驟 1～3 聚焦）'}</span>
            <span>x ≈ {focusX.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min={0}
            max={slices - 1}
            step={1}
            value={clampedFocus}
            onChange={(e) => setFocusIdx(Number(e.target.value))}
          />
        </div>

        <div style={{ fontSize: '0.88rem', marginTop: '0.6rem' }}>
          {mode === 'washer' ? (
            <>
              <div className="callout" style={{ marginBottom: '0.6rem' }}>
                <strong>{isEn ? 'Washer Slice Formula:' : '單片墊片體積公式：'}</strong>
                <MathText text={`$dV = \\pi\\left([R(x)]^2 - [r(x)]^2\\right)dx = \\pi\\left((\\sqrt{x})^2 - (x^2)^2\\right)dx$`} />
              </div>
              <p style={{ margin: '0.3rem 0' }}>
                <MathText text={isEn ? `At $x \\approx ${focusX.toFixed(2)}$: $R = ${washerOuter(focusX).toFixed(2)}$, $r = ${washerInner(focusX).toFixed(2)}$` : `目前聚焦 $x \\approx ${focusX.toFixed(2)}$：外半徑 $R = ${washerOuter(focusX).toFixed(2)}$，內半徑 $r = ${washerInner(focusX).toFixed(2)}$`} />
              </p>
              <p style={{ margin: '0.3rem 0' }}>
                <MathText text={isEn ? `Sum of $n=${slices}$ washers: $${approxVol.toFixed(4)}$` : `$n=${slices}$ 片墊片加總近似體積：$${approxVol.toFixed(4)}$`} />
              </p>
              <p style={{ color: 'var(--primary)', fontWeight: 700, margin: '0.3rem 0' }}>
                <MathText text={isEn ? `Exact integral $\\pi\\int_0^1 (x - x^4)\\,dx = \\frac{3\\pi}{10} \\approx ${exactWasher.toFixed(4)}$` : `精確體積 $\\pi\\int_0^1 (x - x^4)\\,dx = \\frac{3\\pi}{10} \\approx ${exactWasher.toFixed(4)}$`} />
              </p>
            </>
          ) : (
            <>
              <div className="callout" style={{ marginBottom: '0.6rem' }}>
                <strong>{isEn ? 'Cylindrical Shell Formula:' : '單層柱殼體積公式：'}</strong>
                <MathText text={`$dV = 2\\pi r \\cdot h \\cdot dx = 2\\pi x (2x - x^2)\\,dx$`} />
              </div>
              <p style={{ margin: '0.3rem 0' }}>
                <MathText text={isEn ? `At $x \\approx ${focusX.toFixed(2)}$: radius $r = ${focusX.toFixed(2)}$, height $h = ${focusH.toFixed(2)}$` : `目前聚焦 $x \\approx ${focusX.toFixed(2)}$：半徑 $r = ${focusX.toFixed(2)}$，高度 $h = ${focusH.toFixed(2)}$`} />
              </p>
              <p style={{ margin: '0.3rem 0' }}>
                <MathText text={isEn ? `Sum of $n=${slices}$ shells: $${approxVol.toFixed(4)}$` : `$n=${slices}$ 層柱殼加總近似體積：$${approxVol.toFixed(4)}$`} />
              </p>
              <p style={{ color: 'var(--primary)', fontWeight: 700, margin: '0.3rem 0' }}>
                <MathText text={isEn ? `Exact integral $2\\pi\\int_0^2 x(2x-x^2)\\,dx = \\frac{8\\pi}{3} \\approx ${exactShell.toFixed(4)}$` : `精確體積 $2\\pi\\int_0^2 x(2x-x^2)\\,dx = \\frac{8\\pi}{3} \\approx ${exactShell.toFixed(4)}$`} />
              </p>
            </>
          )}
        </div>

        <div style={{ display: 'flex', gap: '0.45rem', marginTop: '0.6rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setStep((s) => (s < 4 ? s + 1 : 1))}
          >
            {isEn ? 'Next 3D Step →' : '下一個 3D 步驟 →'}
          </button>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => {
              setYaw(0.55);
              setPitch(0.38);
              setSweepDeg(300);
            }}
          >
            {isEn ? 'Reset 3D View' : '重設 3D 視角'}
          </button>
        </div>
      </div>
    </div>
  );
};
