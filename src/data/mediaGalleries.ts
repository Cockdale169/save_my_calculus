import { MediaItem } from '../types/curriculum';

const img = (file: string) => `./images/${file}`;

type BilingualMedia = {
  src: string;
  zh: { title: string; caption: string };
  en: { title: string; caption: string };
  credit?: string;
};

const M: Record<string, BilingualMedia> = {
  cantor: {
    src: img('cantor.jpg'),
    zh: {
      title: '格奧爾格·康托爾（Georg Cantor, 1845–1918）',
      caption: '集合論之父。他首次證明「無窮大也有大小之分」（可數無窮 $\\aleph_0$ 小於連續統 $\\mathfrak{c}$），奠定了現代數學的共同語言。',
    },
    en: {
      title: 'Georg Cantor (1845–1918)',
      caption: 'Founder of set theory. He proved that infinities come in different sizes (countable $\\aleph_0$ vs. the continuum $\\mathfrak{c}$), establishing the universal language of modern mathematics.',
    },
    credit: 'Wikimedia Commons · Public Domain',
  },
  venn: {
    src: img('venn_diagram.png'),
    zh: {
      title: '文氏圖（Venn Diagram）與集合運算',
      caption: '用封閉區域視覺化呈現交集（$A \\cap B$）、聯集（$A \\cup B$）、差集與補集，是理解笛摩根定律與機率事件空間最直覺的工具。',
    },
    en: {
      title: 'Venn Diagram & Set Operations',
      caption: 'Visualizes intersections ($A \\cap B$), unions ($A \\cup B$), differences, and complements—making De Morgan’s laws and probability event spaces intuitive.',
    },
    credit: 'Wikimedia Commons · CC BY-SA',
  },
  russell: {
    src: img('russell.jpg'),
    zh: {
      title: '伯特蘭·羅素（Bertrand Russell, 1872–1970）',
      caption: '提出著名的「羅素悖論」（理髮師悖論）：「所有不包含自己的集合所組成的集合」會導致邏輯矛盾，進而催生了嚴謹的 ZFC 公理化集合論。',
    },
    en: {
      title: 'Bertrand Russell (1872–1970)',
      caption: 'Discovered Russell’s Paradox—the set of all sets that do not contain themselves—which revealed flaws in naive set theory and led to the ZFC axioms.',
    },
    credit: 'Wikimedia Commons · Public Domain',
  },
  pascal: {
    src: img('pascal.jpg'),
    zh: {
      title: '布萊茲·帕斯卡（Blaise Pascal, 1623–1662）',
      caption: '1654 年與費馬通信討論「賭局中斷時如何公平分錢」（點數問題），正式誕生了機率論與「期望值」的核心思想。',
    },
    en: {
      title: 'Blaise Pascal (1623–1662)',
      caption: 'His 1654 correspondence with Fermat on fairly dividing stakes in an interrupted game (“problem of points”) gave birth to probability theory and expected value.',
    },
    credit: 'Wikimedia Commons · Public Domain',
  },
  huygens: {
    src: img('huygens.jpg'),
    zh: {
      title: '克里斯蒂安·惠更斯（Christiaan Huygens, 1629–1695）',
      caption: '1657 年出版史上第一本機率論專書《論賭博中的計算》，首次系統化定義並寫出期望值 $E(X) = \\sum x_i p_i$ 的計算方法。',
    },
    en: {
      title: 'Christiaan Huygens (1629–1695)',
      caption: 'Published the first textbook on probability in 1657 (De ratiociniis in ludo aleae), formalizing expected value $E(X) = \\sum x_i p_i$.',
    },
    credit: 'Wikimedia Commons · Public Domain',
  },
  galton: {
    src: img('galton_board.jpg'),
    zh: {
      title: '高爾頓板（Galton Board / 豆機）',
      caption: '每顆鋼珠撞擊釘子向左或向右（伯努利試驗），大量鋼珠落下後自然堆疊成「二項分布 $\\to$ 常態分布」的鐘形曲線，完美示範中央極限定理與期望值集中現象。',
    },
    en: {
      title: 'Galton Board (Bean Machine)',
      caption: 'Each bead bounces left or right (Bernoulli trials); thousands of beads naturally pile into a binomial-to-normal bell curve, illustrating the Central Limit Theorem.',
    },
    credit: 'Wikimedia Commons · CC BY-SA',
  },
  unitCircle: {
    src: img('unit_circle.png'),
    zh: {
      title: '單位圓與弧度制（Unit Circle）',
      caption: '半徑 $r=1$ 的圓上，點 $(\\cos\\theta, \\sin\\theta)$ 隨弧度 $\\theta$ 旋轉。弧度制讓 $\\lim_{\\theta\\to 0}\\frac{\\sin\\theta}{\\theta}=1$ 與 $(\\sin x)\'=\\cos x$ 保持最簡潔的形式。',
    },
    en: {
      title: 'Unit Circle & Radian Measure',
      caption: 'On a circle of radius $1$, the point $(\\cos\\theta, \\sin\\theta)$ traces angle $\\theta$ in radians—the natural unit that makes $(\\sin x)\' = \\cos x$.',
    },
    credit: 'Wikimedia Commons · CC BY-SA',
  },
  euler: {
    src: img('euler.jpg'),
    zh: {
      title: '萊昂哈德·歐拉（Leonhard Euler, 1707–1783）',
      caption: '數學史上最多產的大師：引入常數 $e$、函數記號 $f(x)$、歐拉恆等式 $e^{i\\pi}+1=0$，並於 1768 年提出用切線步進逼近微分方程的「歐拉法」。',
    },
    en: {
      title: 'Leonhard Euler (1707–1783)',
      caption: 'One of history’s most prolific mathematicians: introduced $e$, $f(x)$, $e^{i\\pi}+1=0$, and the tangent-stepping Euler’s method for differential equations (1768).',
    },
    credit: 'Wikimedia Commons · Public Domain',
  },
  cobweb: {
    src: img('cobweb_plot.png'),
    zh: {
      title: '蛛網圖（Cobweb Plot）與離散迭代',
      caption: '透過「垂直打到曲線 $y=f(x)$、水平打到對角線 $y=x$」反覆交替，不需展開代數就能一眼看出平衡點是收斂穩定、發散還是進入週期振盪。',
    },
    en: {
      title: 'Cobweb Plot for Discrete Iteration',
      caption: 'Alternating vertically to $y=f(x)$ and horizontally to $y=x$ visually reveals whether a fixed point is attracting, repelling, or oscillating.',
    },
    credit: 'Wikimedia Commons · CC BY-SA',
  },
  newton: {
    src: img('newton.jpg'),
    zh: {
      title: '艾薩克·牛頓（Isaac Newton, 1642–1727）',
      caption: '微積分共同創立者。他從運動速度與加速度出發發展「流數術」（導數），並提出切線求根法（牛頓法）與微積分基本定理。',
    },
    en: {
      title: 'Isaac Newton (1642–1727)',
      caption: 'Co-founder of calculus. Driven by physics and motion, he developed fluxions (derivatives), tangent-line root finding (Newton’s method), and the FTC.',
    },
    credit: 'Wikimedia Commons · Public Domain',
  },
  leibniz: {
    src: img('leibniz.jpg'),
    zh: {
      title: '戈特弗里德·萊布尼茲（Gottfried Wilhelm Leibniz, 1646–1716）',
      caption: '獨立創立微積分並發明沿用至今的符號：微分 $\\frac{dy}{dx}$ 與積分號 $\\int$（拉長的 S，代表求和 Summa），讓連鎖律與變數代換極為直覺。',
    },
    en: {
      title: 'Gottfried Wilhelm Leibniz (1646–1716)',
      caption: 'Independently founded calculus and created the modern notation $\\frac{dy}{dx}$ and $\\int$ (elongated S for Summa), making the chain rule and substitution effortless.',
    },
    credit: 'Wikimedia Commons · Public Domain',
  },
  lhopital: {
    src: img('lhopital.jpg'),
    zh: {
      title: '紀堯姆·德·羅必達（Guillaume de l’Hôpital, 1661–1704）',
      caption: '出版史上第一本微積分教科書，收錄了導師約翰·白努利所發現的 $0/0$ 與 $\\infty/\\infty$ 不定型求極限法則，後世稱為「羅必達法則」。',
    },
    en: {
      title: 'Guillaume de l’Hôpital (1661–1704)',
      caption: 'Published the first calculus textbook, featuring Johann Bernoulli’s rule for $0/0$ and $\\infty/\\infty$ indeterminate limits—now known as L’Hôpital’s Rule.',
    },
    credit: 'Wikimedia Commons · Public Domain',
  },
  taylor: {
    src: img('taylor_series.png'),
    zh: {
      title: '線性逼近與多項式逼近（Taylor Approximation）',
      caption: '一階切線 $L(x)=f(a)+f\'(a)(x-a)$ 在 $x=a$ 附近貼合曲線；加上高階項後，多項式就能在更大範圍內精準逼近如 $\\sin x$、$e^x$ 等複雜函數。',
    },
    en: {
      title: 'Linear & Polynomial Approximation (Taylor Series)',
      caption: 'The tangent line $L(x)=f(a)+f\'(a)(x-a)$ matches the curve locally; adding higher-order terms approximates transcendental functions like $\\sin x$ over wider intervals.',
    },
    credit: 'Wikimedia Commons · Public Domain',
  },
  newtonFractal: {
    src: img('newton_fractal.png'),
    zh: {
      title: '牛頓碎形（Newton Fractal）— 初始值敏感度',
      caption: '在複平面上對 $z^3 - 1 = 0$ 套用牛頓法，不同顏色代表收斂到哪一個根。邊界處呈現無限精細的碎形，直觀警告我們「初始猜測 $x_0$ 選不好會劇烈震盪或跳到別的根」！',
    },
    en: {
      title: 'Newton Fractal — Sensitivity to Initial Guess',
      caption: 'Coloring the complex plane by which root of $z^3-1=0$ Newton’s method converges to reveals fractal boundaries—a vivid reminder that initial guesses matter.',
    },
    credit: 'Wikimedia Commons · CC BY-SA',
  },
  eulerMethod: {
    src: img('euler_method.png'),
    zh: {
      title: '歐拉法折線逼近示意圖',
      caption: '藍色為未知真實解曲線，紅色折線為每步沿斜率 $f(t_n, y_n)$ 前進步長 $h$ 的數值近似。步長 $h$ 越小，折線就越緊密貼合真實曲線。',
    },
    en: {
      title: 'Euler’s Method Polygonal Approximation',
      caption: 'The blue curve is the true solution; the red polygonal path steps along local slopes $f(t_n, y_n)$ with step size $h$. Smaller $h$ yields closer tracking.',
    },
    credit: 'Wikimedia Commons · Public Domain',
  },
  archimedes: {
    src: img('archimedes.jpg'),
    zh: {
      title: '阿基米德（Archimedes, c. 287–212 BC）',
      caption: '早在微積分誕生前兩千年，阿基米德就以「窮竭法」與無窮薄切片精算拋物線弓形面積與球體體積，是定積分與旋轉體切片法（圓盤/墊片法）的思想先驅。',
    },
    en: {
      title: 'Archimedes (c. 287–212 BC)',
      caption: 'Two millennia before calculus, Archimedes used the method of exhaustion and thin slices to find areas and sphere volumes—the direct ancestor of integration and washer slicing.',
    },
    credit: 'Wikimedia Commons · Public Domain',
  },
  riemann: {
    src: img('riemann.jpg'),
    zh: {
      title: '伯恩哈德·黎曼（Bernhard Riemann, 1826–1866）',
      caption: '1854 年首次給出定積分的嚴格數學定義（黎曼和的極限），讓「曲線下面積」不再只是幾何直覺，而能推廣到工程、物理與數值積分計算。',
    },
    en: {
      title: 'Bernhard Riemann (1826–1866)',
      caption: 'Gave the first rigorous definition of the definite integral in 1854 via limits of Riemann sums, turning geometric area into a foundational analytical and computational tool.',
    },
    credit: 'Wikimedia Commons · Public Domain',
  },
  riemannSum: {
    src: img('riemann_sum.png'),
    zh: {
      title: '黎曼和（Riemann Sum）矩形逼近面積',
      caption: '將區間 $[a, b]$ 切成 $n$ 個寬度 $\\Delta x$ 的細長矩形並加總高度乘寬度。當 $n \\to \\infty$（$\\Delta x \\to 0$），矩形總面積收斂為精確的定積分 $\\int_a^b f(x)\\,dx$。',
    },
    en: {
      title: 'Riemann Sum Rectangular Approximation',
      caption: 'Partitioning $[a,b]$ into $n$ thin rectangles of width $\\Delta x$ and summing their areas converges to the exact definite integral $\\int_a^b f(x)\\,dx$ as $n \\to \\infty$.',
    },
    credit: 'Wikimedia Commons · CC BY-SA',
  },
  lebesgue: {
    src: img('lebesgue_integral.png'),
    zh: {
      title: '黎曼積分（藍：切定義域 x）vs. 勒貝格積分（紅：切值域 y）',
      caption: '黎曼積分像「按順序點鈔」，垂直切割 $x$ 軸；勒貝格積分像「先按面額分類再數張數」，水平切割 $y$ 軸，成為現代機率論與連續隨機變數期望值的理論基石。',
    },
    en: {
      title: 'Riemann (Blue: Slice Domain x) vs. Lebesgue (Red: Slice Range y)',
      caption: 'Riemann integration slices the $x$-axis vertically, while Lebesgue integration groups values horizontally along $y$—forming the bedrock of modern probability theory.',
    },
    credit: 'Wikimedia Commons · CC BY-SA',
  },
  solidOfRevolution: {
    src: img('solid_of_revolution.png'),
    zh: {
      title: '旋轉體 3D 立體模型（Solid of Revolution）',
      caption: '將平面區域繞固定軸旋轉 $360^\\circ$ 形成三維立體。垂直於轉軸切片得到「圓盤 / 墊片（Washer）」，平行於轉軸包覆則得到「圓柱殼（Shell）」。',
    },
    en: {
      title: '3D Solid of Revolution',
      caption: 'Revolving a 2D region $360^\\circ$ around an axis sweeps out a 3D solid: slicing perpendicular to the axis gives disks/washers; slicing parallel gives cylindrical shells.',
    },
    credit: 'Wikimedia Commons · CC BY-SA',
  },
  shellIntegration: {
    src: img('shell_integration.png'),
    zh: {
      title: '柱殼法（Cylindrical Shell Method）套娃分解圖',
      caption: '把旋轉體想像成一層層同心圓柱薄殼（像洋蔥或衛生紙捲），單層展開就是長 $2\\pi r$、高 $h$、厚 $dx$ 的薄片，總體積為 $\\int 2\\pi r h\\,dx$。',
    },
    en: {
      title: 'Cylindrical Shell Decomposition',
      caption: 'Visualizes a solid of revolution as nested thin cylindrical shells; unrolling one shell yields a slab of volume $2\\pi r \\cdot h \\cdot dx$.',
    },
    credit: 'Wikimedia Commons · CC BY-SA',
  },
  verhulst: {
    src: img('verhulst.jpg'),
    zh: {
      title: '皮埃爾·弗朗索瓦·韋呂勒（Pierre François Verhulst, 1804–1849）',
      caption: '1838 年提出著名的「羅吉斯成長方程」$\\frac{dP}{dt}=rP(1-\\frac{P}{K})$，修正馬爾薩斯無限制指數成長模型，成為生態學、流行病學與神經網路 Sigmoid 函數的起源。',
    },
    en: {
      title: 'Pierre François Verhulst (1804–1849)',
      caption: 'Formulated the logistic growth equation $\\frac{dP}{dt}=rP(1-\\frac{P}{K})$ in 1838, modeling carrying capacity in ecology, epidemiology, and modern ML sigmoid curves.',
    },
    credit: 'Wikimedia Commons · Public Domain',
  },
  saddleSurface: {
    src: img('saddle_surface.png'),
    zh: {
      title: '雙曲拋物面 / 馬鞍面（Saddle Surface, $z = x^2 - y^2$）',
      caption: '多變數微積分最經典的臨界點案例：原點處兩個偏導數 $f_x=f_y=0$，但沿 $x$ 方向向上彎（極小）、沿 $y$ 方向向下彎（極大），因此既非極大也非極小，稱為「鞍點」。',
    },
    en: {
      title: 'Hyperbolic Paraboloid / Saddle Surface ($z = x^2 - y^2$)',
      caption: 'A classic multivariable critical point: both $f_x=0$ and $f_y=0$ at the origin, yet it curves upward along $x$ and downward along $y$—a saddle point, not an extremum.',
    },
    credit: 'Wikimedia Commons · Public Domain',
  },
  laplace: {
    src: img('laplace.jpg'),
    zh: {
      title: '皮埃爾-西蒙·拉普拉斯（Pierre-Simon Laplace, 1749–1827）',
      caption: '獨立重新發現並寫出今日通用形式的貝氏定理 $P(A|B)=\\frac{P(B|A)P(A)}{P(B)}$，更將貝葉斯推論應用於天文學軌道估計與人口統計。',
    },
    en: {
      title: 'Pierre-Simon Laplace (1749–1827)',
      caption: 'Independently rediscovered and formulated Bayes’ theorem in its modern form $P(A|B)=\\frac{P(B|A)P(A)}{P(B)}$, applying Bayesian inference to astronomy and demographics.',
    },
    credit: 'Wikimedia Commons · Public Domain',
  },
  turing: {
    src: img('turing.jpg'),
    zh: {
      title: '艾倫·圖靈（Alan Turing, 1912–1954）',
      caption: '二戰期間在布萊切利園發展出基於貝葉斯對數勝算（Banburismus）的統計破譯法，用新截獲的密文不斷更新「先驗 $\\to$ 後驗」，大幅縮短破解德軍密碼的時間。',
    },
    en: {
      title: 'Alan Turing (1912–1954)',
      caption: 'At Bletchley Park during WWII, Turing pioneered Bayesian log-odds updating (Banburismus) to systematically narrow down German cipher settings from intercepted messages.',
    },
    credit: 'Wikimedia Commons · Public Domain',
  },
  enigma: {
    src: img('enigma.jpg'),
    zh: {
      title: '恩尼格瑪密碼機（Enigma Machine）',
      caption: '二戰德軍的轉子加密機，每日設定組合高達天文數字。圖靈團隊透過貝葉斯推論累積證據權重（decibans），成功將海量猜測縮小至可機械驗證的範圍。',
    },
    en: {
      title: 'Enigma Cipher Machine',
      caption: 'WWII rotor cipher machine with astronomically many daily settings. Turing’s Bayesian evidence scoring (decibans) helped crack Enigma years ahead of schedule.',
    },
    credit: 'Wikimedia Commons · CC BY-SA',
  },
  gauss: {
    src: img('gauss.jpg'),
    zh: {
      title: '卡爾·弗里德里希·高斯（Carl Friedrich Gauss, 1777–1855）',
      caption: '「數學王子」在研究天文觀測誤差時推導出常態分布（高斯分布）與最小平方法，高斯積分 $\\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx = \\sqrt{\\pi}$ 更是連續機率與廣義積分的經典名題。',
    },
    en: {
      title: 'Carl Friedrich Gauss (1777–1855)',
      caption: 'Derived the normal (Gaussian) distribution and least squares while analyzing astronomical measurement errors; the Gaussian integral $\\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx=\\sqrt{\\pi}$ is a cornerstone of probability.',
    },
    credit: 'Wikimedia Commons · Public Domain',
  },
};

const NODE_GALLERY_KEYS: Record<string, Array<keyof typeof M>> = {
  'HS-SET-THEORY': ['cantor', 'venn', 'russell'],
  'HS-EXP-LOG': ['euler'],
  'HS-TRIG-UNIT-CIRCLE': ['unitCircle', 'euler'],
  'HS-EXPECTED-VALUE': ['pascal', 'huygens', 'galton'],
  'C1-COBWEB-EQUILIBRIA': ['cobweb'],
  'C1-LIMIT-DERIVATIVE-INTUITION': ['newton', 'leibniz'],
  'C1-LIMIT-SQUEEZE': ['lhopital', 'newton'],
  'C1-DERIVATIVE-CHAIN-RULE': ['leibniz'],
  'C1-LINEAR-APPROX': ['taylor', 'newton'],
  'C1-NEWTON-METHOD': ['newton', 'newtonFractal'],
  'C1-ODE-INTRO-EULER': ['euler', 'eulerMethod'],
  'C1-ANTIDERIVATIVE': ['leibniz', 'newton'],
  'C1-INTEGRAL-FTC': ['archimedes', 'riemann', 'riemannSum', 'lebesgue'],
  'C1-INTEGRAL-TECHNIQUES': ['leibniz', 'riemannSum'],
  'C1-VOLUME-WASHER-SHELL': ['solidOfRevolution', 'shellIntegration', 'archimedes'],
  'C2-IMPROPER-INTEGRAL': ['gauss', 'riemann'],
  'C2-ODE-LOGISTIC-EULER': ['verhulst', 'euler', 'eulerMethod'],
  'C2-PHASE-PLANE-NULLCLINES': ['verhulst', 'eulerMethod'],
  'C2-MULTIVAR-PARTIAL-DOUBLE': ['saddleSurface'],
  'C2-PROB-BAYES': ['laplace', 'turing', 'enigma'],
  'C2-RV-DISCRETE': ['pascal', 'galton'],
  'C2-RV-CONTINUOUS': ['gauss', 'galton', 'lebesgue'],
  'APP-BIOMED-SYNTHESIS': ['verhulst', 'laplace', 'galton'],
};

export function getMediaGallery(nodeId: string, lang: 'en' | 'zh'): MediaItem[] {
  const keys = NODE_GALLERY_KEYS[nodeId];
  if (!keys) return [];
  return keys.map((key) => {
    const item = M[key];
    const copy = lang === 'en' ? item.en : item.zh;
    return {
      src: item.src,
      title: copy.title,
      caption: copy.caption,
      credit: item.credit,
    };
  });
}
