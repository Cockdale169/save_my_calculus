import { MethodComparison, StrategyTrainerItem } from '../../types/curriculum';

export const EULER_VS_NEWTON_ZH: MethodComparison = {
  badge: '核心方法比較',
  title: '歐拉法（Euler\'s Method）vs. 牛頓法（Newton\'s Method）：完整比較與使用時機',
  subtitle: '兩者都在微積分（一）第 10 週登場、而且都用「切線（線性逼近）」做迭代，考試最容易搞混！一張表徹底分清。',
  diagramType: 'euler-vs-newton',
  leftName: "歐拉法（Euler's Method）",
  rightName: "牛頓法（Newton's Method）",
  sharedCore:
    '兩者都源自「一階線性逼近（切線）」：用一小段直線取代彎曲的函數。關鍵差別在於——歐拉法是**先固定水平步長 $\\Delta t$，沿切線算出新高度 $y_{n+1}$**；牛頓法是**先固定目標高度 $y=0$，沿切線反推落地位置 $x_{n+1}$**！',
  rows: [
    {
      dimension: '解決的核心問題',
      leftValue: '解**微分方程式初值問題（IVP）**：已知變化率 $y\'=f(t,y)$ 與起點，推估未來某時刻的函數值 $y(t)$（描繪一整條未知曲線）。',
      rightValue: '解**代數或超越方程式求根**：已知明確函數 $f(x)$，求滿足 $f(x)=0$ 的近似根 $x^*$（鎖定一個特定數值）。',
    },
    {
      dimension: '迭代公式',
      leftValue: '$y_{n+1} = y_n + \\Delta t \\cdot f(t_n, y_n)$，$t_{n+1} = t_n + \\Delta t$',
      rightValue: '$x_{n+1} = x_n - \\frac{f(x_n)}{f\'(x_n)}$',
    },
    {
      dimension: '已知條件（輸入）',
      leftValue: '斜率規則 $y\'=f(t,y)$、初始條件 $(t_0, y_0)$、步長 $\\Delta t$（或 $h$）。',
      rightValue: '明確的函數 $f(x)$、自己求出的導數 $f\'(x)$、初始猜測值 $x_0$。',
    },
    {
      dimension: '每一步切線怎麼用？',
      leftValue: '從 $(t_n, y_n)$ 出發，**固定往右跨 $\\Delta t$**，沿切線往前推進得到下一個點 $(t_{n+1}, y_{n+1})$。',
      rightValue: '從 $(x_n, f(x_n))$ 出發，**順著切線衝向 $x$ 軸（令 $y=0$）**，把交點當成下一個猜測值 $x_{n+1}$。',
    },
    {
      dimension: '誤差特性與收斂速度',
      leftValue: '單步局部誤差 $O((\\Delta t)^2)$、總誤差 $O(\\Delta t)$（一階精確）；步數多時誤差會逐步累積，須靠縮小 $\\Delta t$ 提高精度。',
      rightValue: '在單根附近為**二次收斂**（有效位數幾乎每步翻倍），通常 2～4 步就能達到極高精度。',
    },
    {
      dimension: '常見失敗或失真情境',
      leftValue: '步長 $\\Delta t$ 太大會嚴重偏離曲線，甚至產生數值震盪發散（例如羅吉斯模型 $r\\Delta t \\ge 2$）。',
      rightValue: '踩到水平切線 $f\'(x_n)=0$ 會除以零失敗；初始值 $x_0$ 選太遠可能跳到別的根或來回震盪不收斂。',
    },
  ],
  whenToUseLeft: {
    title: '什麼時候用「歐拉法」？',
    triggers: [
      '題目給定**微分方程式** $\\frac{dy}{dt} = f(t,y)$（例如族群成長、藥物代謝、冷卻速率）與初始值 $y(t_0)=y_0$。',
      '出現關鍵字：「Euler\'s method」、「步長 $\\Delta t$（或 $h$）」、「估算 $y(1)$ 或 $N(2)$」。',
      '該 ODE 沒有簡單解析公式，或題目明確要求用數值表格一步步推進。',
    ],
    summary: '核心目標：從「變化率規則」推演**未來隨時間變化的軌跡 $y(t)$**。',
  },
  whenToUseRight: {
    title: '什麼時候用「牛頓法」？',
    triggers: [
      '題目給定**方程式** $f(x)=0$（或 $g(x)=h(x)$，移項成 $g(x)-h(x)=0$），且無法用二次公式或代數法直接解開（如 $x^3-10=0$、$e^x=x+2$）。',
      '出現關鍵字：「Newton\'s method」、「近似根 / zero / root」、「初始猜測 $x_0$」、「求 $x_1, x_2$」。',
      '生醫／工程應用中需反解「何時濃度剛好達到某門檻」的超越方程式。',
    ],
    summary: '核心目標：從「已知函數 $f(x)$」快速鎖定**使函數值歸零的精確數值 $x^*$**。',
  },
  quickTip:
    '看到 **$y\' = \\dots$ 且給步長 $\\Delta t$** $\\Rightarrow$ 用**歐拉法**（往前畫曲線）；看到 **$f(x) = 0$ 且給起點 $x_0$** $\\Rightarrow$ 用**牛頓法**（往下找零點）！',
};

export const EULER_VS_NEWTON_EN: MethodComparison = {
  badge: 'Method Comparison',
  title: "Euler's Method vs. Newton's Method: Full Comparison & When to Use Each",
  subtitle:
    'Both appear in Week 10 of Calculus I and both iterate using tangent lines (linear approximation)—a classic exam mix-up! Here is how to tell them apart instantly.',
  diagramType: 'euler-vs-newton',
  leftName: "Euler's Method",
  rightName: "Newton's Method",
  sharedCore:
    'Both are built on first-order linear approximation (tangent lines). The crucial difference: **Euler\'s method fixes the horizontal step $\\Delta t$ and marches along the tangent to compute a new height $y_{n+1}$**; **Newton\'s method fixes the target height $y=0$ and slides down the tangent to find a new horizontal position $x_{n+1}$**!',
  rows: [
    {
      dimension: 'Core Problem Solved',
      leftValue: 'Solving an **ODE Initial Value Problem (IVP)**: given a rate-of-change rule $y\'=f(t,y)$ and a starting point, approximate $y(t)$ at a future time (tracing an unknown curve).',
      rightValue: 'Solving **root-finding equations**: given an explicit function $f(x)$, approximate a root $x^*$ where $f(x)=0$ (pinpointing a single number).',
    },
    {
      dimension: 'Iteration Formula',
      leftValue: '$y_{n+1} = y_n + \\Delta t \\cdot f(t_n, y_n)$, $t_{n+1} = t_n + \\Delta t$',
      rightValue: '$x_{n+1} = x_n - \\frac{f(x_n)}{f\'(x_n)}$',
    },
    {
      dimension: 'Required Inputs',
      leftValue: 'Slope rule $y\'=f(t,y)$, initial condition $(t_0, y_0)$, and step size $\\Delta t$ (or $h$).',
      rightValue: 'Explicit function $f(x)$, its derivative $f\'(x)$, and an initial guess $x_0$.',
    },
    {
      dimension: 'How Each Tangent Step Works',
      leftValue: 'Start at $(t_n, y_n)$, **step right by fixed $\\Delta t$**, and follow the tangent line to reach $(t_{n+1}, y_{n+1})$.',
      rightValue: 'Start at $(x_n, f(x_n))$, **follow the tangent down to the $x$-axis ($y=0$)**, and use the $x$-intercept as $x_{n+1}$.',
    },
    {
      dimension: 'Error & Convergence',
      leftValue: 'Local error $O((\\Delta t)^2)$, global error $O(\\Delta t)$ (first-order accurate); errors accumulate over steps and require smaller $\\Delta t$ for precision.',
      rightValue: '**Quadratic convergence** near a simple root (accurate digits roughly double every step)—typically reaches high accuracy in 2–4 steps.',
    },
    {
      dimension: 'Failure / Breakdown Cases',
      leftValue: 'Large $\\Delta t$ causes drift or numerical oscillation/instability (e.g., $r\\Delta t \\ge 2$ in the logistic model).',
      rightValue: 'Landing on a horizontal tangent $f\'(x_n)=0$ causes division by zero; a poor $x_0$ may jump to another root or oscillate.',
    },
  ],
  whenToUseLeft: {
    title: "When to Use Euler's Method",
    triggers: [
      'You are given a **differential equation** $\\frac{dy}{dt} = f(t,y)$ (population growth, drug kinetics, cooling) and an initial value $y(t_0)=y_0$.',
      'Keywords appear: "Euler\'s method", "step size $\\Delta t$ (or $h$)", "estimate $y(1)$ or $N(2)$".',
      'The ODE has no simple closed-form solution, or the problem asks for a step-by-step numerical table.',
    ],
    summary: 'Goal: Forecast an **unknown trajectory $y(t)$ over time** from its rate-of-change rule.',
  },
  whenToUseRight: {
    title: "When to Use Newton's Method",
    triggers: [
      'You are given an **algebraic or transcendental equation** $f(x)=0$ (or $g(x)=h(x)$, rewritten as $g(x)-h(x)=0$) with no closed-form root formula (e.g., $x^3-10=0$, $e^x=x+2$).',
      'Keywords appear: "Newton\'s method", "approximate the root / zero", "initial guess $x_0$", "find $x_1, x_2$".',
      'Applications requiring solving for an exact threshold time or intersection coordinate.',
    ],
    summary: 'Goal: Rapidly lock onto a **specific root $x^*$** where a known function equals zero.',
  },
  quickTip:
    'See **$y\' = \\dots$ with step size $\\Delta t$** $\\Rightarrow$ use **Euler\'s Method** (trace a curve forward); see **$f(x) = 0$ with initial guess $x_0$** $\\Rightarrow$ use **Newton\'s Method** (shoot down to zero)!',
};

export const EULER_VS_NEWTON_TRAINER_ZH: StrategyTrainerItem[] = [
  {
    scenario: '題目給定 $\\frac{dy}{dt} = t + 2y$、$y(0) = 1$，要求估算 $y(1)$（取 $\\Delta t = 0.5$）。',
    question: '這題應該選用哪一種數值方法？',
    choices: [
      {
        label: '歐拉法（Euler\'s Method）',
        isCorrect: true,
        feedback: '完全正確！題目給的是微分方程式 $y\'=f(t,y)$、初始條件與步長 $\\Delta t$，目的是往前推估未知曲線在 $t=1$ 的高度，正是歐拉法的標準戰場。',
      },
      {
        label: '牛頓法（Newton\'s Method）',
        isCorrect: false,
        feedback: '牛頓法是用來求已知函數 $f(x)=0$ 的根，這裡我們連函數公式 $y(t)$ 都不知道，只有斜率規則 $y\'=t+2y$！',
      },
    ],
  },
  {
    scenario: '題目要求解藥物濃度達標時間：$e^{-0.2t} + 0.1t = 0.8$，給定初始猜測 $t_0 = 2$。',
    question: '這題應該選用哪一種數值方法？',
    choices: [
      {
        label: '歐拉法（Euler\'s Method）',
        isCorrect: false,
        feedback: '題目並沒有給微分方程式 $dy/dt$，也沒有步長 $\\Delta t$，而是要解一個超越方程式的根！',
      },
      {
        label: '牛頓法（Newton\'s Method）',
        isCorrect: true,
        feedback: '正確！先移項設 $f(t) = e^{-0.2t} + 0.1t - 0.8 = 0$，再從 $t_0=2$ 開始用牛頓法 $t_{n+1} = t_n - f(t_n)/f\'(t_n)$ 快速鎖定根。',
      },
    ],
  },
];

export const EULER_VS_NEWTON_TRAINER_EN: StrategyTrainerItem[] = [
  {
    scenario: 'Given $\\frac{dy}{dt} = t + 2y$ with $y(0) = 1$, estimate $y(1)$ using $\\Delta t = 0.5$.',
    question: 'Which numerical method should you use?',
    choices: [
      {
        label: "Euler's Method",
        isCorrect: true,
        feedback: 'Spot on! You are given an ODE $y\'=f(t,y)$, an initial condition, and a step size $\\Delta t$ to project an unknown curve forward to $t=1$.',
      },
      {
        label: "Newton's Method",
        isCorrect: false,
        feedback: "Newton's method finds roots of a known equation $f(x)=0$; here we don't even have a formula for $y(t)$—only its slope rule!",
      },
    ],
  },
  {
    scenario: 'Solve for the target drug-concentration time $e^{-0.2t} + 0.1t = 0.8$ starting from an initial guess $t_0 = 2$.',
    question: 'Which numerical method should you use?',
    choices: [
      {
        label: "Euler's Method",
        isCorrect: false,
        feedback: 'There is no differential equation $dy/dt$ or step size $\\Delta t$ here—this is a transcendental root-finding equation!',
      },
      {
        label: "Newton's Method",
        isCorrect: true,
        feedback: "Correct! Rearrange to $f(t) = e^{-0.2t} + 0.1t - 0.8 = 0$ and iterate $t_{n+1} = t_n - f(t_n)/f'(t_n)$ from $t_0 = 2$.",
      },
    ],
  },
];
