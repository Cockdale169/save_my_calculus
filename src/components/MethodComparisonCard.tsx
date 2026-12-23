import React from 'react';
import { GitCompareArrows, Compass, CheckCircle2 } from 'lucide-react';
import { MethodComparison } from '../types/curriculum';
import { MathText } from './MathText';
import { useI18n } from '../store/i18n';

const EulerVsNewtonSvg: React.FC<{ isEn: boolean }> = ({ isEn }) => (
  <svg
    viewBox="0 0 680 205"
    width="100%"
    style={{ display: 'block', maxWidth: 680, margin: '0 auto' }}
    role="img"
    aria-label={isEn ? "Visual comparison of Euler's Method vs Newton's Method" : '歐拉法與牛頓法幾何意義對照圖'}
  >
    {/* Left panel: Euler's Method */}
    <rect x={10} y={8} width={320} height={188} rx={12} fill="rgba(0, 130, 127, 0.06)" stroke="#0f766e" strokeWidth={1.3} />
    <text x={170} y={30} fontSize={12.5} textAnchor="middle" fill="#0f766e" fontWeight="bold">
      {isEn ? "Euler's Method: Trace Curve y(t)" : '歐拉法：往前描繪未知曲線 y(t)'}
    </text>
    <line x1={32} y1={164} x2={310} y2={164} stroke="#64748b" strokeWidth={1.3} />
    <line x1={44} y1={44} x2={44} y2={172} stroke="#64748b" strokeWidth={1.3} />
    <path d="M 62 146 Q 170 124 290 56" fill="none" stroke="#0f5c8a" strokeWidth={2.2} />
    <polyline points="62,146 138,134 214,108 290,72" fill="none" stroke="#dc2626" strokeWidth={2.2} strokeDasharray="5 2" />
    <circle cx={62} cy={146} r={3.8} fill="#dc2626" />
    <circle cx={138} cy={134} r={3.8} fill="#dc2626" />
    <circle cx={214} cy={108} r={3.8} fill="#dc2626" />
    <circle cx={290} cy={72} r={3.8} fill="#dc2626" />
    <line x1={62} y1={146} x2={138} y2={146} stroke="#0f766e" strokeWidth={1.3} strokeDasharray="3 2" />
    <line x1={138} y1={146} x2={138} y2={134} stroke="#0f766e" strokeWidth={1.3} />
    <text x={100} y={158} fontSize={10} textAnchor="middle" fill="#0f766e" fontWeight="bold">
      {isEn ? 'Fixed Δt' : '固定步長 Δt'}
    </text>
    <text x={174} y={140} fontSize={9.5} fill="#dc2626" fontWeight="bold">
      Δy = Δt·f(tₙ,yₙ)
    </text>
    <text x={170} y={184} fontSize={10} textAnchor="middle" fill="#475569">
      {isEn ? 'Given Δt → step along tangent to find new height yₙ₊₁' : '給定水平步長 Δt → 沿切線推算新高度 yₙ₊₁'}
    </text>

    {/* Right panel: Newton's Method */}
    <rect x={350} y={8} width={320} height={188} rx={12} fill="rgba(0, 113, 227, 0.06)" stroke="#0071e3" strokeWidth={1.3} />
    <text x={510} y={30} fontSize={12.5} textAnchor="middle" fill="#0071e3" fontWeight="bold">
      {isEn ? "Newton's Method: Hit x-axis (y = 0)" : '牛頓法：沿切線找零點 (y = 0)'}
    </text>
    <line x1={372} y1={144} x2={650} y2={144} stroke="#64748b" strokeWidth={1.5} />
    <line x1={384} y1={44} x2={384} y2={170} stroke="#64748b" strokeWidth={1.3} />
    <path d="M 412 162 Q 520 124 632 48" fill="none" stroke="#0f5c8a" strokeWidth={2.2} />
    <circle cx={452} cy={144} r={4} fill="#15803d" />
    <text x={442} y={160} fontSize={9.8} textAnchor="middle" fill="#15803d" fontWeight="bold">
      {isEn ? 'Root x*' : '真實根 x*'}
    </text>
    <circle cx={604} cy={68} r={4} fill="#dc2626" />
    <line x1={604} y1={68} x2={604} y2={144} stroke="#94a3b8" strokeDasharray="3 2" />
    <line x1={604} y1={68} x2={504} y2={144} stroke="#dc2626" strokeWidth={2} />
    <circle cx={504} cy={144} r={3.8} fill="#b45309" />
    <text x={604} y={160} fontSize={10} textAnchor="middle" fill="#dc2626" fontWeight="bold">x₀</text>
    <text x={504} y={160} fontSize={10} textAnchor="middle" fill="#b45309" fontWeight="bold">x₁</text>
    <text x={552} y={62} fontSize={9.5} fill="#dc2626" fontWeight="bold">
      {isEn ? 'Set y = 0' : '令切線 y = 0'}
    </text>
    <text x={510} y={184} fontSize={10} textAnchor="middle" fill="#475569">
      {isEn ? 'Fix target y = 0 → slide down tangent to new xₙ₊₁' : '鎖定目標高度 y = 0 → 沿切線反推新位置 xₙ₊₁'}
    </text>
  </svg>
);

const RiemannModernSvg: React.FC<{ isEn: boolean }> = ({ isEn }) => (
  <svg
    viewBox="0 0 680 205"
    width="100%"
    style={{ display: 'block', maxWidth: 680, margin: '0 auto' }}
    role="img"
    aria-label={isEn ? 'Riemann vertical slicing vs Lebesgue horizontal slicing & numerical quadrature' : '黎曼切橫軸數值求積 vs 勒貝格切縱軸示意圖'}
  >
    {/* Left panel: Riemann / Numerical Quadrature (vertical slicing + trapezoid upgrade) */}
    <rect x={10} y={8} width={320} height={188} rx={12} fill="rgba(0, 130, 127, 0.06)" stroke="#0f766e" strokeWidth={1.3} />
    <text x={170} y={30} fontSize={12} textAnchor="middle" fill="#0f766e" fontWeight="bold">
      {isEn ? 'Riemann → Numerical Quadrature (Slice x-axis)' : '黎曼和 → 電腦數值積分（切橫軸 x）'}
    </text>
    <line x1={32} y1={160} x2={310} y2={160} stroke="#64748b" strokeWidth={1.3} />
    <line x1={44} y1={44} x2={44} y2={168} stroke="#64748b" strokeWidth={1.3} />
    {/* Trapezoids under curve */}
    <polygon points="62,160 62,126 116,96 116,160" fill="rgba(14,165,233,0.22)" stroke="#0284c7" strokeWidth={1.2} />
    <polygon points="116,160 116,96 170,74 170,160" fill="rgba(14,165,233,0.22)" stroke="#0284c7" strokeWidth={1.2} />
    <polygon points="170,160 170,74 224,84 224,160" fill="rgba(14,165,233,0.22)" stroke="#0284c7" strokeWidth={1.2} />
    <polygon points="224,160 224,84 278,118 278,160" fill="rgba(14,165,233,0.22)" stroke="#0284c7" strokeWidth={1.2} />
    <path d="M 54 132 Q 155 56 290 128" fill="none" stroke="#0f5c8a" strokeWidth={2.4} />
    <circle cx={62} cy={126} r={3} fill="#dc2626" />
    <circle cx={116} cy={96} r={3} fill="#dc2626" />
    <circle cx={170} cy={74} r={3} fill="#dc2626" />
    <circle cx={224} cy={84} r={3} fill="#dc2626" />
    <circle cx={278} cy={118} r={3} fill="#dc2626" />
    <text x={170} y={56} fontSize={10} textAnchor="middle" fill="#dc2626" fontWeight="bold">
      {isEn ? '∑ wᵢ f(xᵢ): Trapezoid / Simpson / Gauss' : '∑ wᵢ f(xᵢ)：梯形法／辛普森／高斯求積'}
    </text>
    <text x={170} y={182} fontSize={10} textAnchor="middle" fill="#475569">
      {isEn ? 'Partition domain x → sum weighted strip areas' : '把定義域 x 切段 → 電腦加權加總各段面積'}
    </text>

    {/* Right panel: Lebesgue Integral (horizontal slicing by value y) */}
    <rect x={350} y={8} width={320} height={188} rx={12} fill="rgba(0, 113, 227, 0.06)" stroke="#0071e3" strokeWidth={1.3} />
    <text x={510} y={30} fontSize={12} textAnchor="middle" fill="#0071e3" fontWeight="bold">
      {isEn ? 'Lebesgue Integral (Slice y-axis by Height)' : '勒貝格積分（改切縱軸高度 y）'}
    </text>
    <line x1={372} y1={160} x2={650} y2={160} stroke="#64748b" strokeWidth={1.3} />
    <line x1={384} y1={44} x2={384} y2={168} stroke="#64748b" strokeWidth={1.3} />
    {/* Horizontal level bands */}
    <rect x={384} y={132} width={250} height={28} fill="rgba(124,58,237,0.12)" stroke="#7c3aed" strokeDasharray="3 2" />
    <rect x={384} y={104} width={250} height={28} fill="rgba(0,113,227,0.14)" stroke="#0071e3" strokeDasharray="3 2" />
    <rect x={384} y={76} width={250} height={28} fill="rgba(14,165,233,0.16)" stroke="#0284c7" strokeDasharray="3 2" />
    <path d="M 394 132 Q 495 56 630 128" fill="none" stroke="#0f5c8a" strokeWidth={2.4} />
    <text x={379} y={93} fontSize={9.5} textAnchor="end" fill="#0284c7" fontWeight="bold">y₃</text>
    <text x={379} y={121} fontSize={9.5} textAnchor="end" fill="#0071e3" fontWeight="bold">y₂</text>
    <text x={379} y={149} fontSize={9.5} textAnchor="end" fill="#7c3aed" fontWeight="bold">y₁</text>
    <text x={515} y={56} fontSize={10} textAnchor="middle" fill="#6d28d9" fontWeight="bold">
      {isEn ? 'Group by height y × measure μ({x : f(x) ≈ y})' : '依高度 y 分組 × 該高度集合的測度 μ'}
    </text>
    <text x={510} y={182} fontSize={10} textAnchor="middle" fill="#475569">
      {isEn ? 'Handles wild discontinuities & modern probability' : '能處理極破碎函數，現代機率論與統計基石'}
    </text>
  </svg>
);

const BayesUpdateSvg: React.FC<{ isEn: boolean }> = ({ isEn }) => (
  <svg
    viewBox="0 0 680 205"
    width="100%"
    style={{ display: 'block', maxWidth: 680, margin: '0 auto' }}
    role="img"
    aria-label={isEn ? 'Bayesian prior-to-posterior updating vs Frequentist fixed parameter' : '貝氏學派分布更新 vs 頻率學派固定參數示意圖'}
  >
    {/* Left panel: Bayesian Updating */}
    <rect x={10} y={8} width={320} height={188} rx={12} fill="rgba(0, 130, 127, 0.06)" stroke="#0f766e" strokeWidth={1.3} />
    <text x={170} y={30} fontSize={12} textAnchor="middle" fill="#0f766e" fontWeight="bold">
      {isEn ? 'Bayesian: Update Belief Distribution' : '貝氏學派：隨證據更新信念分布'}
    </text>
    <line x1={32} y1={156} x2={310} y2={156} stroke="#64748b" strokeWidth={1.3} />
    {/* Wide Prior curve */}
    <path d="M 42 156 Q 110 105 178 156" fill="rgba(148,163,184,0.22)" stroke="#64748b" strokeWidth={1.8} strokeDasharray="4 2" />
    {/* Likelihood curve */}
    <path d="M 140 156 Q 218 82 292 156" fill="rgba(245,158,11,0.16)" stroke="#d97706" strokeWidth={1.8} strokeDasharray="3 2" />
    {/* Sharp Posterior curve */}
    <path d="M 118 156 Q 178 48 238 156" fill="rgba(15,118,110,0.26)" stroke="#0f766e" strokeWidth={2.5} />
    <text x={85} y={118} fontSize={9.5} fill="#475569" fontWeight="bold">{isEn ? 'Prior' : '先驗'}</text>
    <text x={252} y={114} fontSize={9.5} fill="#b45309" fontWeight="bold">{isEn ? 'Data' : '數據概似'}</text>
    <text x={178} y={56} fontSize={10} textAnchor="middle" fill="#0f766e" fontWeight="bold">{isEn ? 'Posterior (Sharper!)' : '後驗分布（更精準！）'}</text>
    <text x={170} y={180} fontSize={10} textAnchor="middle" fill="#475569">
      {isEn ? 'Posterior ∝ Likelihood × Prior (Credible Interval)' : '後驗 ∝ 概似 × 先驗（直接回答參數的機率）'}
    </text>

    {/* Right panel: Frequentist */}
    <rect x={350} y={8} width={320} height={188} rx={12} fill="rgba(0, 113, 227, 0.06)" stroke="#0071e3" strokeWidth={1.3} />
    <text x={510} y={30} fontSize={12} textAnchor="middle" fill="#0071e3" fontWeight="bold">
      {isEn ? 'Frequentist: Fixed θ & Repeated Samples' : '頻率學派：固定真值 θ 與重複抽樣'}
    </text>
    <line x1={510} y1={46} x2={510} y2={160} stroke="#dc2626" strokeWidth={2} strokeDasharray="4 2" />
    <text x={510} y={44} fontSize={9.8} textAnchor="middle" fill="#dc2626" fontWeight="bold">
      {isEn ? 'Fixed True θ' : '固定未知真值 θ'}
    </text>
    {/* Repeated confidence intervals */}
    {[70, 92, 114, 136].map((y, idx) => {
      const starts = [445, 470, 410, 460];
      const ends = [545, 575, 495, 560];
      const hit = idx !== 2;
      return (
        <g key={y}>
          <line x1={starts[idx]} y1={y} x2={ends[idx]} y2={y} stroke={hit ? '#0071e3' : '#dc2626'} strokeWidth={2.2} />
          <circle cx={(starts[idx] + ends[idx]) / 2} cy={y} r={3.2} fill={hit ? '#0071e3' : '#dc2626'} />
        </g>
      );
    })}
    <text x={615} y={118} fontSize={9.5} fill="#dc2626" fontWeight="bold">{isEn ? '5% miss' : '偶爾沒包中'}</text>
    <text x={510} y={180} fontSize={10} textAnchor="middle" fill="#475569">
      {isEn ? 'Data is random → 95% CI & p-value over repeats' : '不設先驗 → 靠重複抽樣的信賴區間與 p-value'}
    </text>
  </svg>
);

const SetBridgeSvg: React.FC<{ isEn: boolean }> = ({ isEn }) => (
  <svg
    viewBox="0 0 680 205"
    width="100%"
    style={{ display: 'block', maxWidth: 680, margin: '0 auto' }}
    role="img"
    aria-label={isEn ? 'Set Theory as the universal foundation for Calculus, Probability, and CS/SQL' : '集合論作為微積分、機率與資料庫程式之共同地基示意圖'}
  >
    {/* Left panel: Core Set Building Blocks */}
    <rect x={10} y={8} width={320} height={188} rx={12} fill="rgba(0, 130, 127, 0.06)" stroke="#0f766e" strokeWidth={1.3} />
    <text x={170} y={30} fontSize={12} textAnchor="middle" fill="#0f766e" fontWeight="bold">
      {isEn ? 'Set Theory Building Blocks' : '集合論核心積木（數學底層語法）'}
    </text>
    <circle cx={125} cy={104} r={42} fill="rgba(14,165,233,0.2)" stroke="#0284c7" strokeWidth={1.8} />
    <circle cx={195} cy={104} r={42} fill="rgba(245,158,11,0.2)" stroke="#d97706" strokeWidth={1.8} />
    <text x={102} y={108} fontSize={10.5} textAnchor="middle" fill="#0369a1" fontWeight="bold">A \ B</text>
    <text x={160} y={108} fontSize={10.5} textAnchor="middle" fill="#7c2d12" fontWeight="bold">A ∩ B</text>
    <text x={218} y={108} fontSize={10.5} textAnchor="middle" fill="#b45309" fontWeight="bold">B \ A</text>
    <text x={170} y={176} fontSize={10} textAnchor="middle" fill="#475569">
      {isEn ? '∈, ⊆, ∅, ∪, ∩, Aᶜ, P(A), A × B' : '元素 ∈、子集 ⊆、空集 ∅、聯交差補、笛卡兒積 A×B'}
    </text>

    {/* Right panel: 4 Pillars Built on Sets */}
    <rect x={350} y={8} width={320} height={188} rx={12} fill="rgba(0, 113, 227, 0.06)" stroke="#0071e3" strokeWidth={1.3} />
    <text x={510} y={30} fontSize={12} textAnchor="middle" fill="#0071e3" fontWeight="bold">
      {isEn ? '4 Major Fields Powered by Sets' : '建構在集合論之上的四大領域'}
    </text>
    <rect x={368} y={46} width={136} height={54} rx={8} fill="rgba(14,165,233,0.14)" stroke="#0284c7" />
    <text x={436} y={67} fontSize={10.5} textAnchor="middle" fill="#0369a1" fontWeight="bold">{isEn ? 'Calculus & Functions' : '微積分與函數'}</text>
    <text x={436} y={85} fontSize={9.2} textAnchor="middle" fill="#475569">{isEn ? 'Intervals [a,b], ℝ², f: A→B' : '區間 [a,b]、定義域、ℝ²'}</text>

    <rect x={516} y={46} width={136} height={54} rx={8} fill="rgba(16,185,129,0.14)" stroke="#059669" />
    <text x={584} y={67} fontSize={10.5} textAnchor="middle" fill="#047857" fontWeight="bold">{isEn ? 'Probability & Bayes' : '機率論與貝氏'}</text>
    <text x={584} y={85} fontSize={9.2} textAnchor="middle" fill="#475569">{isEn ? 'Sample space Ω, events A⊆Ω' : '樣本空間 Ω、互斥 A∩B=∅'}</text>

    <rect x={368} y={112} width={136} height={54} rx={8} fill="rgba(245,158,11,0.14)" stroke="#d97706" />
    <text x={436} y={133} fontSize={10.5} textAnchor="middle" fill="#b45309" fontWeight="bold">{isEn ? 'Databases (SQL)' : '資料庫 SQL'}</text>
    <text x={436} y={151} fontSize={9.2} textAnchor="middle" fill="#475569">{isEn ? 'INNER JOIN, UNION, EXCEPT' : 'JOIN=∩、UNION=∪'}</text>

    <rect x={516} y={112} width={136} height={54} rx={8} fill="rgba(124,58,237,0.14)" stroke="#7c3aed" />
    <text x={584} y={133} fontSize={10.5} textAnchor="middle" fill="#6d28d9" fontWeight="bold">{isEn ? 'CS Logic & AI' : '程式邏輯與 AI'}</text>
    <text x={584} y={151} fontSize={9.2} textAnchor="middle" fill="#475569">{isEn ? 'De Morgan, HashSet, Graphs' : '笛摩根化簡、圖論 G=(V,E)'}</text>
  </svg>
);

const WasherVsShellSvg: React.FC<{ isEn: boolean }> = ({ isEn }) => (
  <svg
    viewBox="0 0 680 215"
    width="100%"
    style={{ display: 'block', maxWidth: 680, margin: '0 auto' }}
    role="img"
    aria-label={isEn ? '3D Progressive Visual Comparison: Washer Method vs Cylindrical Shell Method' : '3D 漸進流程對照：墊片法 vs 柱殼法立體示意圖'}
  >
    {/* Left Panel: Washer Method 3-step visual */}
    <rect x={10} y={8} width={320} height={198} rx={12} fill="rgba(0, 130, 127, 0.06)" stroke="#0f766e" strokeWidth={1.3} />
    <text x={170} y={29} fontSize={12} textAnchor="middle" fill="#0f766e" fontWeight="bold">
      {isEn ? 'Washer Method: Slice ⊥ Axis (Donut)' : '墊片法：切片 ⊥ 旋轉軸（甜甜圈空心片）'}
    </text>
    {/* Mini Step 1: 2D strip */}
    <rect x={22} y={42} width={84} height={110} rx={8} fill="rgba(255,255,255,0.7)" stroke="#cbd5e1" />
    <text x={64} y={56} fontSize={9} textAnchor="middle" fill="#475569" fontWeight="bold">{isEn ? '1. Strip ⊥ Axis' : '① 細條⊥軸'}</text>
    <line x1={30} y1={132} x2={98} y2={132} stroke="#dc2626" strokeWidth={1.5} strokeDasharray="3 2" />
    <path d="M 34 132 Q 62 72 94 70" fill="none" stroke="#0f766e" strokeWidth={1.8} />
    <path d="M 34 132 Q 66 122 94 70" fill="none" stroke="#dc2626" strokeWidth={1.5} />
    <rect x={60} y={84} width={8} height={32} fill="rgba(13,148,136,0.45)" stroke="#0f766e" />
    <text x={64} y={145} fontSize={8.5} textAnchor="middle" fill="#dc2626">dx</text>
    <text x={115} y={98} fontSize={12} textAnchor="middle" fill="#0f766e" fontWeight="bold">→</text>
    {/* Mini Step 2: 3D Washer */}
    <rect x={124} y={42} width={96} height={110} rx={8} fill="rgba(255,255,255,0.7)" stroke="#cbd5e1" />
    <text x={172} y={56} fontSize={9} textAnchor="middle" fill="#475569" fontWeight="bold">{isEn ? '2. 3D Washer' : '② 繞出 3D 墊片'}</text>
    <ellipse cx={178} cy={104} rx={20} ry={34} fill="rgba(13,148,136,0.2)" stroke="#0f766e" strokeWidth={1.5} />
    <ellipse cx={166} cy={104} rx={20} ry={34} fill="rgba(13,148,136,0.35)" stroke="#0f766e" strokeWidth={1.6} />
    <ellipse cx={166} cy={104} rx={8} ry={14} fill="#ffffff" stroke="#dc2626" strokeWidth={1.5} strokeDasharray="2 2" />
    <line x1={166} y1={104} x2={166} y2={70} stroke="#0f766e" strokeWidth={1.6} />
    <text x={156} y={84} fontSize={9} fill="#0f766e" fontWeight="bold">R</text>
    <text x={176} y={108} fontSize={9} fill="#dc2626" fontWeight="bold">r</text>
    <text x={229} y={98} fontSize={12} textAnchor="middle" fill="#0f766e" fontWeight="bold">→</text>
    {/* Mini Step 3: Formula */}
    <rect x={238} y={42} width={82} height={110} rx={8} fill="rgba(13,148,136,0.12)" stroke="#0f766e" />
    <text x={279} y={58} fontSize={9} textAnchor="middle" fill="#0f766e" fontWeight="bold">{isEn ? '3. Integrate' : '③ 積分堆疊'}</text>
    <text x={279} y={86} fontSize={9.5} textAnchor="middle" fill="#0f5c8a" fontWeight="bold">π(R² − r²)</text>
    <text x={279} y={104} fontSize={9} textAnchor="middle" fill="#475569">{isEn ? 'Outer − Inner' : '大圓 − 小洞'}</text>
    <text x={279} y={128} fontSize={8.5} textAnchor="middle" fill="#dc2626" fontWeight="bold">≠ π(R − r)²!</text>
    <text x={170} y={178} fontSize={10} textAnchor="middle" fill="#475569">
      {isEn ? 'Around x-axis → integrate dx · Around y-axis → integrate dy' : '繞水平軸積 dx ｜ 繞鉛直軸積 dy（切片始終垂直軸）'}
    </text>

    {/* Right Panel: Shell Method 3-step visual */}
    <rect x={350} y={8} width={320} height={198} rx={12} fill="rgba(0, 113, 227, 0.06)" stroke="#0071e3" strokeWidth={1.3} />
    <text x={510} y={29} fontSize={12} textAnchor="middle" fill="#0071e3" fontWeight="bold">
      {isEn ? 'Shell Method: Strip ∥ Axis (Unroll Tin Can)' : '柱殼法：細條 ∥ 旋轉軸（剪開空心圓筒）'}
    </text>
    {/* Mini Step 1: 2D strip parallel to y-axis */}
    <rect x={362} y={42} width={84} height={110} rx={8} fill="rgba(255,255,255,0.7)" stroke="#cbd5e1" />
    <text x={404} y={56} fontSize={9} textAnchor="middle" fill="#475569" fontWeight="bold">{isEn ? '1. Strip ∥ Axis' : '① 細條∥軸'}</text>
    <line x1={376} y1={62} x2={376} y2={140} stroke="#dc2626" strokeWidth={1.6} strokeDasharray="3 2" />
    <path d="M 376 132 Q 406 62 436 132" fill="rgba(0,113,227,0.16)" stroke="#0071e3" strokeWidth={1.6} />
    <rect x={404} y={88} width={7} height={44} fill="rgba(245,158,11,0.55)" stroke="#b45309" />
    <text x={391} y={144} fontSize={8.5} textAnchor="middle" fill="#b45309">r = x</text>
    <text x={455} y={98} fontSize={12} textAnchor="middle" fill="#0071e3" fontWeight="bold">→</text>
    {/* Mini Step 2: 3D Cylinder */}
    <rect x={464} y={42} width={92} height={110} rx={8} fill="rgba(255,255,255,0.7)" stroke="#cbd5e1" />
    <text x={510} y={56} fontSize={9} textAnchor="middle" fill="#475569" fontWeight="bold">{isEn ? '2. Thin Shell' : '② 繞出空心筒'}</text>
    <ellipse cx={510} cy={78} rx={26} ry={9} fill="rgba(245,158,11,0.25)" stroke="#b45309" strokeWidth={1.5} />
    <line x1={484} y1={78} x2={484} y2={126} stroke="#b45309" strokeWidth={1.5} />
    <line x1={536} y1={78} x2={536} y2={126} stroke="#dc2626" strokeWidth={2} strokeDasharray="3 2" />
    <path d="M 484 126 A 26 9 0 0 0 536 126" fill="none" stroke="#b45309" strokeWidth={1.5} />
    <text x={510} y={145} fontSize={8.5} textAnchor="middle" fill="#dc2626">{isEn ? '✂️ Cut red line' : '✂️ 沿紅線剪開'}</text>
    <text x={565} y={98} fontSize={12} textAnchor="middle" fill="#0071e3" fontWeight="bold">→</text>
    {/* Mini Step 3: Unrolled Slab */}
    <rect x={574} y={42} width={86} height={110} rx={8} fill="rgba(0,113,227,0.12)" stroke="#0071e3" />
    <text x={617} y={58} fontSize={9} textAnchor="middle" fill="#0071e3" fontWeight="bold">{isEn ? '3. Unroll Slab' : '③ 攤平薄板'}</text>
    <rect x={584} y={76} width={66} height={34} fill="rgba(245,158,11,0.34)" stroke="#b45309" strokeWidth={1.4} />
    <text x={617} y={96} fontSize={9.2} textAnchor="middle" fill="#7c2d12" fontWeight="bold">2πr · h</text>
    <text x={617} y={125} fontSize={8.5} textAnchor="middle" fill="#0071e3" fontWeight="bold">× 厚 dx</text>
    <text x={510} y={178} fontSize={10} textAnchor="middle" fill="#475569">
      {isEn ? 'Around y-axis → integrate dx · Around x-axis → integrate dy' : '繞鉛直軸積 dx ｜ 繞水平軸積 dy（細條始終平行軸）'}
    </text>
  </svg>
);

export const MethodComparisonCard: React.FC<{ comparison: MethodComparison }> = ({ comparison }) => {
  const { lang } = useI18n();
  const isEn = lang === 'en';

  return (
    <div
      id="sec-comparison"
      className="card"
      style={{ borderLeft: '4px solid var(--accent)', background: 'var(--tint-teal)' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
        <span className="badge badge-app" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
          <GitCompareArrows size={13} /> {comparison.badge}
        </span>
      </div>
      <h2 style={{ margin: '0.4rem 0 0.25rem' }}>
        <MathText text={comparison.title} />
      </h2>
      <p style={{ margin: '0 0 0.85rem', fontSize: '0.92rem', color: 'var(--text-muted)' }}>
        <MathText text={comparison.subtitle} />
      </p>

      <div className="callout" style={{ marginBottom: '0.9rem' }}>
        <strong>{isEn ? 'Shared Foundation: ' : '共同核心本質：'}</strong>
        <MathText text={comparison.sharedCore} />
      </div>

      {comparison.diagramType && (
        <div
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 14,
            padding: '0.75rem',
            marginBottom: '0.95rem',
          }}
        >
          <div className="svg-adaptive">
            {comparison.diagramType === 'euler-vs-newton' ? (
              <EulerVsNewtonSvg isEn={isEn} />
            ) : comparison.diagramType === 'riemann-modern' ? (
              <RiemannModernSvg isEn={isEn} />
            ) : comparison.diagramType === 'bayes-update' ? (
              <BayesUpdateSvg isEn={isEn} />
            ) : comparison.diagramType === 'set-bridge' ? (
              <SetBridgeSvg isEn={isEn} />
            ) : (
              <WasherVsShellSvg isEn={isEn} />
            )}
          </div>
        </div>
      )}

      {/* Comparison Table */}
      <div
        style={{
          overflowX: 'auto',
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 14,
          marginBottom: '1rem',
        }}
      >
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: '0.88rem',
            minWidth: 520,
          }}
        >
          <thead>
            <tr style={{ background: 'var(--surface-alt)', borderBottom: '1px solid var(--border-strong)' }}>
              <th style={{ textAlign: 'left', padding: '0.65rem 0.8rem', width: '19%', color: 'var(--text-muted)' }}>
                {isEn ? 'Dimension' : '比較面向'}
              </th>
              <th style={{ textAlign: 'left', padding: '0.65rem 0.8rem', width: '40.5%', color: 'var(--tint-teal-text)' }}>
                <MathText text={comparison.leftName} />
              </th>
              <th style={{ textAlign: 'left', padding: '0.65rem 0.8rem', width: '40.5%', color: 'var(--primary)' }}>
                <MathText text={comparison.rightName} />
              </th>
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map((row, idx) => (
              <tr
                key={idx}
                style={{
                  borderBottom: idx < comparison.rows.length - 1 ? '1px solid var(--border)' : 'none',
                }}
              >
                <td style={{ padding: '0.65rem 0.8rem', fontWeight: 700, verticalAlign: 'top' }}>
                  <MathText text={row.dimension} />
                </td>
                <td style={{ padding: '0.65rem 0.8rem', verticalAlign: 'top' }}>
                  <MathText text={row.leftValue} />
                </td>
                <td style={{ padding: '0.65rem 0.8rem', verticalAlign: 'top' }}>
                  <MathText text={row.rightValue} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* When to Use Decision Boxes */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '0.85rem',
          marginBottom: '0.85rem',
        }}
      >
        <div
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderTop: '3px solid var(--accent)',
            borderRadius: 14,
            padding: '0.85rem 0.95rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, color: 'var(--tint-teal-text)', marginBottom: '0.4rem' }}>
            <Compass size={16} /> <MathText text={comparison.whenToUseLeft.title} />
          </div>
          <ul style={{ margin: '0 0 0.5rem', paddingLeft: '1.15rem', fontSize: '0.87rem' }}>
            {comparison.whenToUseLeft.triggers.map((tr, ti) => (
              <li key={ti} style={{ marginBottom: '0.25rem' }}>
                <MathText text={tr} />
              </li>
            ))}
          </ul>
          <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            <MathText text={comparison.whenToUseLeft.summary} />
          </div>
        </div>

        <div
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderTop: '3px solid var(--primary)',
            borderRadius: 14,
            padding: '0.85rem 0.95rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '0.4rem' }}>
            <CheckCircle2 size={16} /> <MathText text={comparison.whenToUseRight.title} />
          </div>
          <ul style={{ margin: '0 0 0.5rem', paddingLeft: '1.15rem', fontSize: '0.87rem' }}>
            {comparison.whenToUseRight.triggers.map((tr, ti) => (
              <li key={ti} style={{ marginBottom: '0.25rem' }}>
                <MathText text={tr} />
              </li>
            ))}
          </ul>
          <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            <MathText text={comparison.whenToUseRight.summary} />
          </div>
        </div>
      </div>

      <div className="callout ok" style={{ marginBottom: 0, fontSize: '0.88rem' }}>
        <strong>{isEn ? '3-Second Exam Rule: ' : '考場 3 秒分辨口訣：'}</strong>
        <MathText text={comparison.quickTip} />
      </div>
    </div>
  );
};
