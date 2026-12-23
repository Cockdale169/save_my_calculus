import { MethodComparison, StrategyTrainerItem } from '../../types/curriculum';

export const WASHER_VS_SHELL_ZH: MethodComparison = {
  badge: '旋轉體體積雙法對決',
  title: '墊片法（Washer Method）vs. 柱殼法（Shell Method）：完整比較與選招時機',
  subtitle: '兩種方法算的是同一個 3D 立體體積，差別只在「切片方向跟旋轉軸是**垂直**還是**平行**」！選對方法可以省掉反解 $x(y)$ 的惡夢！',
  diagramType: 'washer-vs-shell',
  leftName: '墊片法（Washer / Disk Method）',
  rightName: '柱殼法（Cylindrical Shell Method）',
  sharedCore:
    '把 2D 區域切出無窮細的矩形條繞軸旋轉 360°：細條**垂直**於旋轉軸會掃出一片空心「墊片（甜甜圈）」；細條**平行**於旋轉軸會掃出一層空心「圓筒（洋蔥皮）」。兩者算出的真實體積完全相等！',
  rows: [
    {
      dimension: '細條與旋轉軸的關係',
      leftValue: '矩形細條 **垂直（$\\perp$）** 於旋轉軸（像切火腿或吐司片）。',
      rightValue: '矩形細條 **平行（$\\parallel$）** 於旋轉軸（像一層層套疊的洋蔥或紙捲筒）。',
    },
    {
      dimension: '單片／單層體積公式',
      leftValue: '$dV = \\pi\\left(R^2 - r^2\\right) d(\\text{軸變數})$（大圓面積減去中間小洞面積，再乘厚度）。',
      rightValue: '$dV = 2\\pi \\cdot (\\text{半徑}) \\cdot (\\text{高度}) \\cdot d(\\text{垂直軸變數})$（把圓筒剪開攤平成長方體薄板！）。',
    },
    {
      dimension: '積分變數對照（必背！）',
      leftValue: '• 繞水平軸（如 $x$ 軸、$y=k$）$\\Rightarrow$ 積 **$dx$**。 • 繞鉛直軸（如 $y$ 軸、$x=k$）$\\Rightarrow$ 積 **$dy$**。',
      rightValue: '• 繞鉛直軸（如 $y$ 軸、$x=k$）$\\Rightarrow$ 積 **$dx$**。 • 繞水平軸（如 $x$ 軸、$y=k$）$\\Rightarrow$ 積 **$dy$**。',
    },
    {
      dimension: '幾何關鍵量怎麼找？',
      leftValue: '**外半徑 $R$**＝離旋轉軸較遠的曲線距離；**內半徑 $r$**＝離旋轉軸較近的曲線距離（若無空洞 $r=0$ 即退化為圓盤法）。',
      rightValue: '**殼半徑**＝細條到旋轉軸的距離（如繞 $y$ 軸即 $x$，繞 $x=c$ 即 $|x-c|$）；**殼高度**＝上曲線減下曲線（或右減左）。',
    },
    {
      dimension: '最常踩的致命地雷',
      leftValue: '把 $\\pi(R^2 - r^2)$ 錯寫成 $\\pi(R - r)^2$！記住：是「大圓面積減小圓面積」，不是半徑先相減再平方！',
      rightValue: '繞偏心軸（例如 $x = -2$ 或 $x = 3$）時忘記修正半徑，仍然傻傻代成 $x$！',
    },
  ],
  whenToUseLeft: {
    title: '什麼時候優先選「墊片法」？',
    triggers: [
      '題目給 $y = f(x)$ 且**繞水平軸（$x$ 軸或 $y = k$）**旋轉 $\\Rightarrow$ 墊片法直接積 $dx$，最順手！',
      '上下邊界是明確的兩條函數（如 $y=\\sqrt{x}$ 與 $y=x^2$），外半徑 $R$、內半徑 $r$ 一眼看出。',
      '題目給 $x = g(y)$ 且繞 $y$ 軸旋轉 $\\Rightarrow$ 直接積 $dy$。',
    ],
    summary: '口訣：「給 $y=f(x)$ 繞 $x$ 軸」無腦選墊片法！',
  },
  whenToUseRight: {
    title: '什麼時候優先選「柱殼法」？',
    triggers: [
      '題目給 $y = f(x)$ 卻要**繞鉛直軸（$y$ 軸或 $x = k$）**旋轉 $\\Rightarrow$ 柱殼法直接積 $dx$，完全不用反解 $x(y)$！',
      '曲線根本反解不開（例如 $y = 2x - x^2$、$y = \\sin(x^2)$ 或 $y = x e^{-x^2}$），用墊片法改積 $dy$ 會直接卡死！',
      '用墊片法必須拆成兩段積分（左右邊界換曲線），但改用柱殼法只需一條積分一次搞定！',
    ],
    summary: '口訣：「給 $y=f(x)$ 繞 $y$ 軸，或反解不開」立刻切換柱殼法！',
  },
  quickTip:
    '考場 3 秒選法：想保住 $dx$ 不想反解 $x(y)$？**繞 $x$ 軸用墊片法 $\\pi(R^2-r^2)dx$；繞 $y$ 軸用柱殼法 $2\\pi x h(x)dx$！**',
};

export const WASHER_VS_SHELL_EN: MethodComparison = {
  badge: 'Volume Methods Head-to-Head',
  title: 'Washer Method vs. Cylindrical Shell Method: Comparison & When to Use Each',
  subtitle:
    'Both compute the exact same 3D volume—the only difference is whether your thin strip is **perpendicular** or **parallel** to the axis of rotation!',
  diagramType: 'washer-vs-shell',
  leftName: 'Washer Method (Hollow Disk)',
  rightName: 'Cylindrical Shell Method (Unrolled Cylinder)',
  sharedCore:
    'Spin an infinitely thin rectangular strip 360° around an axis: a strip **perpendicular** to the axis sweeps a hollow "washer" (donut slice); a strip **parallel** to the axis sweeps a thin "cylindrical shell" (onion layer). Both yield the exact same volume!',
  rows: [
    {
      dimension: 'Strip vs. Axis Orientation',
      leftValue: 'Strip is **perpendicular ($\\perp$)** to the rotation axis (like slicing a loaf of bread).',
      rightValue: 'Strip is **parallel ($\\parallel$)** to the rotation axis (like concentric onion layers or a paper roll).',
    },
    {
      dimension: 'Volume Element Formula',
      leftValue: '$dV = \\pi(R^2 - r^2)\\,d(\\text{axis var})$ (outer disk area minus inner hole area, times thickness).',
      rightValue: '$dV = 2\\pi \\cdot (\\text{radius}) \\cdot (\\text{height}) \\cdot d(\\text{perp var})$ (cut the cylinder and unroll into a flat slab!).',
    },
    {
      dimension: 'Integration Variable',
      leftValue: '• Horizontal axis ($x$-axis, $y=k$) $\\Rightarrow$ integrate **$dx$**. • Vertical axis ($y$-axis, $x=k$) $\\Rightarrow$ integrate **$dy$**.',
      rightValue: '• Vertical axis ($y$-axis, $x=k$) $\\Rightarrow$ integrate **$dx$**. • Horizontal axis ($x$-axis, $y=k$) $\\Rightarrow$ integrate **$dy$**.',
    },
    {
      dimension: 'Key Geometric Measurements',
      leftValue: '**Outer radius $R$** = farther distance to axis; **Inner radius $r$** = closer distance to axis ($r=0$ reduces to Disk Method).',
      rightValue: '**Shell radius** = distance from strip to axis ($x$ for $y$-axis, $|x-c|$ for $x=c$); **Height** = top minus bottom (or right minus left).',
    },
    {
      dimension: 'Most Common Fatal Mistake',
      leftValue: 'Writing $\\pi(R - r)^2$ instead of $\\pi(R^2 - r^2)$! Always square first, then subtract!',
      rightValue: 'Forgetting to shift the radius when rotating around an off-center line like $x = -2$ or $x = 3$!',
    },
  ],
  whenToUseLeft: {
    title: 'When to Pick the Washer Method',
    triggers: [
      'Curves are given as $y = f(x)$ and rotated around a **horizontal axis ($x$-axis or $y=k$)** $\\Rightarrow$ integrates directly in $dx$!',
      'Clear outer and inner boundary curves with no need to invert equations.',
      'Curves given as $x = g(y)$ rotated around the $y$-axis $\\Rightarrow$ integrates directly in $dy$.',
    ],
    summary: 'Rule: "$y=f(x)$ around $x$-axis" $\\Rightarrow$ Washer Method!',
  },
  whenToUseRight: {
    title: 'When to Pick the Shell Method',
    triggers: [
      'Curves are given as $y = f(x)$ and rotated around a **vertical axis ($y$-axis or $x=k$)** $\\Rightarrow$ stays in $dx$ without solving for $x(y)$!',
      'Equation cannot be inverted cleanly (e.g., $y = 2x - x^2$, $y = \\sin(x^2)$, or $y = x e^{-x^2}$)!',
      'Washer method would require splitting into multiple integrals, while Shell takes just one.',
    ],
    summary: 'Rule: "$y=f(x)$ around $y$-axis, or hard to invert" $\\Rightarrow$ Shell Method!',
  },
  quickTip:
    '3-Second Rule to keep $dx$: **around $x$-axis $\\Rightarrow$ Washer $\\pi(R^2-r^2)dx$; around $y$-axis $\\Rightarrow$ Shell $2\\pi x h(x)dx$!**',
};

export const WASHER_VS_SHELL_TRAINER_ZH: StrategyTrainerItem[] = [
  {
    scenario: '題目要求將曲線 $y = \\sin(x^2)$ 在 $x \\in [0, \\sqrt{\\pi}]$ 與 $x$ 軸圍成的區域，**繞 $y$ 軸旋轉**求體積。',
    question: '這題應該用墊片法還是柱殼法？',
    choices: [
      {
        label: '墊片法（改積 $dy$）',
        isCorrect: false,
        feedback: '用墊片法繞 $y$ 軸必須把 $y = \\sin(x^2)$ 反解成 $x(y)$，不僅極度痛苦而且左右兩段分岔，幾乎算不出來！',
      },
      {
        label: '柱殼法（直接積 $dx$）',
        isCorrect: true,
        feedback: '太精準了！用柱殼法寫出 $2\\pi \\int_0^{\\sqrt{\\pi}} x \\sin(x^2)\\,dx$，前面多出來的半徑 $x$ 剛好讓 $u=x^2$ 代換秒殺！',
      },
    ],
  },
  {
    scenario: '將 $y = \\sqrt{x}$ 與 $y = x^2$ 在 $[0, 1]$ 夾成的區域**繞 $x$ 軸旋轉**，外半徑 $R = \\sqrt{x}$、內半徑 $r = x^2$。',
    question: '單片墊片的體積 $dV$ 應該寫成哪一個？',
    choices: [
      {
        label: '$\\pi(\\sqrt{x} - x^2)^2\\,dx$',
        isCorrect: false,
        feedback: '致命陷阱！這是「半徑先相減再平方」，不是「大圓面積減小洞面積」！',
      },
      {
        label: '$\\pi\\left((\\sqrt{x})^2 - (x^2)^2\\right)dx = \\pi(x - x^4)\\,dx$',
        isCorrect: true,
        feedback: '完全正確！墊片面積 $=$ 外圓面積 $\\pi R^2$ 減去內洞面積 $\\pi r^2$，一定要**先各自平方再相減**！',
      },
    ],
  },
];

export const WASHER_VS_SHELL_TRAINER_EN: StrategyTrainerItem[] = [
  {
    scenario: 'Rotate the region under $y = \\sin(x^2)$ on $[0, \\sqrt{\\pi}]$ **around the $y$-axis**.',
    question: 'Which method should you choose?',
    choices: [
      {
        label: 'Washer Method (in $dy$)',
        isCorrect: false,
        feedback: 'Washer around the $y$-axis forces you to invert $y = \\sin(x^2)$ into $x(y)$ across two branches—a nightmare!',
      },
      {
        label: 'Cylindrical Shell Method (in $dx$)',
        isCorrect: true,
        feedback: 'Brilliant! Shell gives $2\\pi \\int_0^{\\sqrt{\\pi}} x \\sin(x^2)\\,dx$, where the extra $x$ factor sets up $u=x^2$ substitution instantly!',
      },
    ],
  },
  {
    scenario: 'Rotate the region between $y = \\sqrt{x}$ ($R$) and $y = x^2$ ($r$) on $[0, 1]$ **around the $x$-axis**.',
    question: 'Which volume element $dV$ is correct?',
    choices: [
      {
        label: '$\\pi(\\sqrt{x} - x^2)^2\\,dx$',
        isCorrect: false,
        feedback: 'Classic trap! Subtracting radii before squaring does NOT give the area of a hollow ring!',
      },
      {
        label: '$\\pi\\left((\\sqrt{x})^2 - (x^2)^2\\right)dx = \\pi(x - x^4)\\,dx$',
        isCorrect: true,
        feedback: 'Spot on! Ring area = outer disk $\\pi R^2$ minus inner hole $\\pi r^2$—always **square first, then subtract**!',
      },
    ],
  },
];
