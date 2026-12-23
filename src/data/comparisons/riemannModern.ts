import { MethodComparison } from '../../types/curriculum';

export const RIEMANN_MODERN_ZH: MethodComparison = {
  badge: '手算 vs. 電腦運算＆現代積分家族',
  title: '黎曼積分是為了手算，還是至今電腦運算也愛用？',
  subtitle: '答案是：**手算解析解（FTC）只適用少數幸運函數；現代電腦運算極度依賴「黎曼和的切分加總精神」，只是升級成更精準的求積公式！**',
  diagramType: 'riemann-modern',
  leftName: '電腦數值積分（黎曼和的現代升級版）',
  rightName: '手算解析積分（FTC）與其他積分家族',
  sharedCore:
    '微積分課堂用「左／右矩形黎曼和」建立直覺與嚴格定義；在現代真實世界中，只要遇到**沒有初等反導數的函數**（如常態分布 $e^{-x^2}$）或**純實驗抽樣數據**（如臨床抽血測藥物濃度），電腦就會直接用黎曼和的演化形式 $\\sum w_i f(x_i)$ 來算！',
  rows: [
    {
      dimension: '核心做法',
      leftValue: '把區間切段並計算加權樣點和 $\\sum_{i=1}^n w_i f(x_i)$。電腦極少用粗糙矩形（誤差 $O(h)$），而是改用**梯形法** $O(h^2)$、**辛普森法** $O(h^4)$ 或**高斯／自適應求積**（如 Python `scipy.integrate.quad`）。',
      rightValue: '先利用積分技巧找出反導數 $F(x)$，再套用微積分基本定理 $F(b)-F(a)$ 得到精確符號答案（例如 $\\frac{8}{3}$ 或 $20(1-e^{-2})$）。',
    },
    {
      dimension: '現行真實應用',
      leftValue: '① **臨床藥動學 $\\text{AUC}$**：對離散抽血點 $(t_i, C_i)$ 用梯形法算總暴露量；② **感測器與訊號處理**：手機 IMU 加速度計每秒百次取樣累加求速度位移；③ **工程 FEA 與電池電量（Ah）**；④ **3D 光線追蹤與 AI**：高維度改用蒙地卡羅隨機抽樣積分。',
      rightValue: '① 理論推導與物理／生醫模型公式化簡；② 作為數值演算法正確性的基準檢核（Benchmark）；③ 快速分析參數（如半衰期 $k$、區間上限 $b$）對總量的影響。',
    },
    {
      dimension: '面對「沒公式」或「不可積」時',
      leftValue: '即使函數沒有初等反導數（如 $\\int e^{-x^2}\\,dx$、$\\int \\frac{\\sin x}{x}\\,dx$）或根本沒有解析公式（只有感測器數據表），電腦照樣能在毫秒內算到小數點後 15 位！',
      rightValue: '若函數沒有初等反導數，手算 FTC 會直接卡關，必須改用泰勒級數展開或交給電腦做數值積分。',
    },
    {
      dimension: '除了黎曼積分，還有哪些其他積分？',
      leftValue: '① 達布積分（Darboux）：用上和 $U_f(P)$、下和 $L_f(P)$ 夾擠，與黎曼積分完全等價。② 黎曼－斯蒂爾傑斯積分（Riemann–Stieltjes）：寫作 $\\int f(x)\\,dg(x)$，用權重變化取代 $\\Delta x$，把離散加總 $\\sum$ 與連續積分 $\\int$ 統一。',
      rightValue: '③ 勒貝格積分（Lebesgue）：改切縱軸高度 $y$（依數值分組乘以測度），能處理高度破碎函數，是現代機率論、統計與量子力學的標準積分。④ 伊藤積分（Itô）：處理金融與隨機過程的布朗運動雜訊。⑤ 蒙地卡羅積分：高維度用隨機撒點克服「維度災難」。',
    },
  ],
  whenToUseLeft: {
    title: '何時交給「電腦數值積分（黎曼和演化）」？',
    triggers: [
      '只有**離散實驗或感測器數據**（如每小時抽血測得的藥物濃度、心電圖／加速度計取樣），根本沒有函數公式。',
      '被積函數**沒有初等反導數**（例如常態分布鐘形曲線 $e^{-x^2}$ 或複雜非線性生醫函數）。',
      '工程模擬、3D 渲染或 AI 模型需要快速算出高精度數值結果。',
    ],
    summary: '實務結論：電腦不是不用黎曼積分，而是把黎曼和的 $\\sum f(c_i)\\Delta x_i$ 升級成梯形法、辛普森法、高斯求積與蒙地卡羅法，天天都在跑！',
  },
  whenToUseRight: {
    title: '何時使用「手算 FTC」或「進階積分家族」？',
    triggers: [
      '函數有明確公式且能找出反導數（微積分考試、理論推導與參數敏感度分析）$\\Rightarrow$ 用 **FTC** $F(b)-F(a)$。',
      '需要同時處理離散跳躍與連續分布 $\\Rightarrow$ **黎曼－斯蒂爾傑斯積分**。',
      '進入高等機率論、測度論、傅立葉分析或極度不連續函數 $\\Rightarrow$ **勒貝格積分**。',
    ],
    summary: '學習定位：黎曼積分是整個積分世界的「共同語言與起點」——先懂切橫軸加總，才能無痛銜接電腦數值求積與高階勒貝格積分！',
  },
  quickTip:
    '考試求精確值用 **FTC（找反導數 $F(b)-F(a)$）**；真實世界沒公式或沒反導數就用**電腦數值積分（黎曼和的梯形／辛普森／高斯升級版）**；高等機率與理論數學則升級成**切縱軸的勒貝格積分**！',
};

export const RIEMANN_MODERN_EN: MethodComparison = {
  badge: 'Hand Calc vs. Computing & Other Integral Families',
  title: 'Is the Riemann Integral Only for Hand Calculation, or Do Computers Still Love It?',
  subtitle:
    'Short answer: **Analytical FTC by hand only works on lucky functions; modern scientific computing relies heavily on the Riemann-sum "slice-and-sum" idea—upgraded into high-precision quadrature rules!**',
  diagramType: 'riemann-modern',
  leftName: 'Computer Numerical Integration (Upgraded Riemann Sums)',
  rightName: 'Analytical Hand Calc (FTC) & Other Integral Families',
  sharedCore:
    'Calculus courses teach left/right rectangle Riemann sums for intuition and rigor. In the real world, whenever a function has **no elementary antiderivative** (like the Gaussian $e^{-x^2}$) or only **discrete lab measurements** (like blood-draw drug concentrations), computers directly evaluate upgraded Riemann-style weighted sums $\\sum w_i f(x_i)$!',
  rows: [
    {
      dimension: 'Core Mechanism',
      leftValue: 'Partition the interval and compute a weighted sum $\\sum_{i=1}^n w_i f(x_i)$. Computers rarely use crude rectangles ($O(h)$ error); they use **Trapezoidal** ($O(h^2)$), **Simpson\'s** ($O(h^4)$), or **Gaussian / Adaptive Quadrature** (e.g., Python `scipy.integrate.quad`).',
      rightValue: 'Find an antiderivative $F(x)$ symbolically and apply the Fundamental Theorem of Calculus $F(b)-F(a)$ to get an exact closed-form expression (e.g., $\\frac{8}{3}$ or $20(1-e^{-2})$).',
    },
    {
      dimension: 'Current Real-World Uses',
      leftValue: '① **Clinical Pharmacokinetics (AUC)**: trapezoidal rule on discrete blood-sample points $(t_i, C_i)$; ② **Sensors & DSP**: integrating 100 Hz phone IMU acceleration into velocity/position; ③ **FEA engineering & battery charge (Ah)**; ④ **3D Ray Tracing & AI**: Monte Carlo sampling for high-dimensional integrals.',
      rightValue: '① Theoretical derivations and simplifying physics/biomedical models; ② Benchmark verification for numerical solvers; ③ Analyzing how parameters (like decay rate $k$ or bound $b$) affect total accumulation.',
    },
    {
      dimension: 'When No Antiderivative Exists',
      leftValue: 'Even with no elementary antiderivative (like $\\int e^{-x^2}\\,dx$ or $\\int \\frac{\\sin x}{x}\\,dx$) or no formula at all (only sensor tables), computers reach 15-digit accuracy in milliseconds!',
      rightValue: 'Hand calculation via FTC hits a wall when no elementary antiderivative exists—you must switch to Taylor series or numerical integration.',
    },
    {
      dimension: 'Other Forms of Integration Beyond Riemann',
      leftValue: '① Darboux Integral: uses upper $U_f(P)$ and lower $L_f(P)$ sums—completely equivalent to Riemann. ② Riemann–Stieltjes Integral: $\\int f(x)\\,dg(x)$ replaces $\\Delta x$ with weight changes, unifying discrete sums $\\sum$ and continuous integrals $\\int$.',
      rightValue: '③ Lebesgue Integral: slices the vertical $y$-axis (grouping by height times measure), handling wildly discontinuous functions—the standard in modern probability, statistics, and quantum mechanics. ④ Itô Integral: integrates noisy stochastic paths (finance/Brownian motion). ⑤ Monte Carlo Integration: random sampling to beat the curse of dimensionality.',
    },
  ],
  whenToUseLeft: {
    title: 'When to Use Computer Numerical Integration',
    triggers: [
      'You only have **discrete experimental or sensor data** (hourly blood concentrations, ECG/accelerometer samples) with no closed-form formula.',
      'The integrand has **no elementary antiderivative** (e.g., normal distribution bell curve $e^{-x^2}$ or complex nonlinear biomedical models).',
      'Engineering simulations, 3D graphics rendering, or AI inference requiring fast numerical values.',
    ],
    summary: 'Bottom line: Computers never abandoned the Riemann idea—they evolved $\\sum f(c_i)\\Delta x_i$ into Trapezoidal, Simpson, Gaussian, and Monte Carlo integration running billions of times a day!',
  },
  whenToUseRight: {
    title: 'When to Use Hand FTC or Advanced Integrals',
    triggers: [
      'The function has a clean formula with an antiderivative (exams, symbolic modeling, parameter analysis) $\\Rightarrow$ **FTC** $F(b)-F(a)$.',
      'Mixing discrete jumps and continuous distributions $\\Rightarrow$ **Riemann–Stieltjes Integral**.',
      'Advanced probability theory, measure theory, Fourier analysis, or highly discontinuous functions $\\Rightarrow$ **Lebesgue Integral**.',
    ],
    summary: 'Role in learning: The Riemann integral is the universal foundation—mastering vertical slicing prepares you for both numerical computing and higher-level Lebesgue theory!',
  },
  quickTip:
    'Use **FTC ($F(b)-F(a)$)** when an antiderivative exists; use **numerical quadrature (upgraded Riemann sums: Trapezoid/Simpson/Gauss)** for real data or non-elementary integrals; use **Lebesgue (horizontal slicing)** in modern probability & analysis!',
};
