import { MethodComparison, StrategyTrainerItem } from '../../types/curriculum';

export const SET_THEORY_BRIDGE_ZH: MethodComparison = {
  badge: '集合論跨領域翻譯對照表',
  title: '集合論如何變成「微積分、機率論、程式邏輯與資料庫 SQL」的共同語言？',
  subtitle: '學會集合論的 6 個符號後，你就同時看懂了數學區間、機率事件、程式碼條件判斷與資料庫查詢！一張表徹底打通。',
  diagramType: 'set-bridge',
  leftName: '集合論純數學語法（微積分／機率）',
  rightName: '資訊科學實戰語法（程式邏輯／SQL 資料庫）',
  sharedCore:
    '現代所有數學與電腦科學都在做同一件事：「把對象裝進集合、定義它們之間的對應關係（函數）、再篩選與組合」——集合論就是整座科學大廈的底層作業系統！',
  rows: [
    {
      dimension: '聯集 $A \\cup B$（至少滿足其一）',
      leftValue: '微積分：定義域分段合併如 $[-2, 1) \\cup (1, \\infty)$；機率論：事件 $A$ **或** $B$ 發生，$P(A \\cup B) = P(A)+P(B)-P(A\\cap B)$。',
      rightValue: '邏輯閘 / 程式：`A || B`（OR）；Python：`A | B`；SQL 資料庫：`SELECT ... UNION SELECT ...`。',
    },
    {
      dimension: '交集 $A \\cap B$（同時滿足兩者）',
      leftValue: '微積分：不等式聯立解區間重疊處；機率論：事件 $A$ **且** $B$ 同時發生（互斥事件即 $A \\cap B = \\emptyset$）。',
      rightValue: '邏輯閘 / 程式：`A && B`（AND）；Python：`A & B`；SQL 資料庫：`INNER JOIN` 或 `INTERSECT`。',
    },
    {
      dimension: '差集 $A \\setminus B$（屬於 $A$ 但不在 $B$）',
      leftValue: '微積分：挖掉奇異點如 $\\mathbb{R} \\setminus \\{0\\}$；機率論：只發生 $A$ 卻沒發生 $B$ 的純事件。',
      rightValue: '程式：`A && !B`；Python：`A - B`；SQL 資料庫：`EXCEPT` 或 `LEFT JOIN ... WHERE B.id IS NULL`（找出沒下單的會員！）。',
    },
    {
      dimension: '補集 $A^c$ 與笛摩根定律',
      leftValue: '機率論：對立事件 $P(A^c) = 1 - P(A)$；「兩者皆不發生」$(A \\cup B)^c = A^c \\cap B^c$。',
      rightValue: '程式重構神技：`!(isAdmin || isVip)` 絕對等價於 `!isAdmin && !isVip`，大幅降低寫出 Bug 的機率！',
    },
    {
      dimension: '笛卡兒積 $A \\times B$ 與函數 $f: A \\to B$',
      leftValue: '座標平面 $\\mathbb{R}^2 = \\mathbb{R} \\times \\mathbb{R}$；函數 $f$ 嚴格定義為 $A \\times B$ 中「每個輸入 $a \\in A$ 恰對應唯一輸出 $b \\in B$」的子集！',
      rightValue: 'SQL `CROSS JOIN`（兩張表所有配對組合）；關聯式資料庫（Relational DB）的「Relation」一詞正是源自集合論的笛卡兒積子集！',
    },
  ],
  whenToUseLeft: {
    title: '微積分與機率論中「什麼時候一定用到集合」？',
    triggers: [
      '求函數**定義域與值域**（如避開分母為 $0$ 或根號內為負，寫成區間交集／聯集）。',
      '寫**機率空間與貝氏定理**（辨識分割 $\\{D, D^c\\}$、互斥 $A\\cap B=\\emptyset$ 與排容計算）。',
      '進入微積分（二）與高微時，理解開區間、閉區間、二重積分區域 $D \\subseteq \\mathbb{R}^2$ 與勒貝格測度。',
    ],
    summary: '基礎結論：集合論語法越熟，微積分與機率題目讀題越快、越不會看漏邊界與條件！',
  },
  whenToUseRight: {
    title: '程式與資料科學中「什麼時候一定用到集合」？',
    triggers: [
      '寫 SQL 撈取資料（找共同用戶用交集 `INNER JOIN`、找流失用戶用差集 `LEFT ANTI JOIN`）。',
      '用 Python `set` 或 JavaScript `Set` 進行 $O(1)$ 超高速去重與成員查詢（`x in my_set` 就是 $x \\in A$！）。',
      '簡化複雜的 `if / else` 條件判斷（笛摩根定律）與圖論網路建模 $G=(V, E)$。',
    ],
    summary: '工程結論：集合論不只是純數學，而是寫出乾淨程式碼與正確 SQL 查詢的底層思維！',
  },
  quickTip:
    '記住三個黃金翻譯：**$\\cup$＝或（OR / UNION）、$\\cap$＝且（AND / INNER JOIN）、笛摩根定律＝括號外取反時裡面的「且／或」要翻轉！**',
};

export const SET_THEORY_BRIDGE_EN: MethodComparison = {
  badge: 'Cross-Field Translation Guide',
  title: 'How Set Theory Powers Calculus, Probability, Code Logic & SQL Databases',
  subtitle:
    'Master 6 core set symbols and you simultaneously unlock calculus intervals, probability event spaces, bug-free boolean code, and SQL queries!',
  diagramType: 'set-bridge',
  leftName: 'Pure Math Syntax (Calculus & Probability)',
  rightName: 'CS & Engineering Syntax (Code Logic & SQL)',
  sharedCore:
    'Every branch of modern math and computer science builds on the same foundation: grouping objects into sets, mapping between them via functions, and filtering or combining them!',
  rows: [
    {
      dimension: 'Union $A \\cup B$ (at least one)',
      leftValue: 'Calculus: piecewise domains like $[-2, 1) \\cup (1, \\infty)$; Probability: $A$ **or** $B$ occurs, $P(A \\cup B) = P(A)+P(B)-P(A\\cap B)$.',
      rightValue: 'Code / Logic gates: `A || B` (OR); Python: `A | B`; SQL: `SELECT ... UNION SELECT ...`.',
    },
    {
      dimension: 'Intersection $A \\cap B$ (both)',
      leftValue: 'Calculus: overlapping solution intervals; Probability: $A$ **and** $B$ both occur (mutually exclusive means $A \\cap B = \\emptyset$).',
      rightValue: 'Code / Logic gates: `A && B` (AND); Python: `A & B`; SQL: `INNER JOIN` or `INTERSECT`.',
    },
    {
      dimension: 'Difference $A \\setminus B$ (in $A$ only)',
      leftValue: 'Calculus: puncturing singularities like $\\mathbb{R} \\setminus \\{0\\}$; Probability: $A$ happens without $B$.',
      rightValue: 'Code: `A && !B`; Python: `A - B`; SQL: `EXCEPT` or `LEFT JOIN ... WHERE B.id IS NULL` (finding non-buying users!).',
    },
    {
      dimension: 'Complement $A^c$ & De Morgan\'s Laws',
      leftValue: 'Probability: $P(A^c) = 1 - P(A)$; "neither occurs" is $(A \\cup B)^c = A^c \\cap B^c$.',
      rightValue: 'Clean-code refactoring: `!(isAdmin || isVip)` is strictly equivalent to `!isAdmin && !isVip`!',
    },
    {
      dimension: 'Cartesian Product $A \\times B$ & Functions',
      leftValue: 'Coordinate plane $\\mathbb{R}^2 = \\mathbb{R} \\times \\mathbb{R}$; a function $f: A \\to B$ is formally a subset of $A \\times B$ assigning one unique output per input!',
      rightValue: 'SQL `CROSS JOIN`; the very word "Relational" in Relational Databases comes from relations as subsets of Cartesian products!',
    },
  ],
  whenToUseLeft: {
    title: 'Where Set Theory Appears in Calculus & Probability',
    triggers: [
      'Writing function **domains and ranges** using interval intersections and unions.',
      'Defining **sample spaces and Bayes partitions** ($\\{D, D^c\\}$, mutually exclusive $A\\cap B=\\emptyset$, inclusion-exclusion).',
      'Multivariable integration regions $D \\subseteq \\mathbb{R}^2$ and Lebesgue measure theory.',
    ],
    summary: 'Math takeaway: Fluency with set notation prevents domain, boundary, and probability-event errors.',
  },
  whenToUseRight: {
    title: 'Where Set Theory Appears in Coding & Data Science',
    triggers: [
      'SQL queries (`INNER JOIN` = intersection, `UNION` = union, `EXCEPT` / anti-join = set difference).',
      'Fast $O(1)$ deduplication and membership checks via Python `set` or JS `Set` (`x in s` is $x \\in A$!).',
      'Simplifying nested `if` conditions via De Morgan\'s Laws and modeling networks as graphs $G=(V, E)$.',
    ],
    summary: 'Engineering takeaway: Set theory is the mental model behind clean boolean logic and accurate SQL queries!',
  },
  quickTip:
    'Three golden translations: **$\\cup$ = OR / UNION, $\\cap$ = AND / INNER JOIN, and De Morgan\'s Law = negating a parenthesis flips AND/OR inside!**',
};

export const SET_THEORY_TRAINER_ZH: StrategyTrainerItem[] = [
  {
    scenario: '設集合 $A = \\{1, 2, \\{3\\}\\}$（注意裡面有一個元素本身就是集合 $\\{3\\}$！）。',
    question: '下列哪一個敘述是**正確**的？',
    choices: [
      {
        label: '$\\{1, 2\\} \\in A$',
        isCorrect: false,
        feedback: '$\\{1, 2\\}$ 是由 $A$ 的兩個元素組成的「子集」，不是 $A$ 裡面的單一元素，應該寫成 $\\{1, 2\\} \\subseteq A$！',
      },
      {
        label: '$\\{3\\} \\in A$ 且 $\\{1, 2\\} \\subseteq A$',
        isCorrect: true,
        feedback: '完全正確！$\\{3\\}$ 直接列在 $A$ 的大括號內，所以是「元素屬於」$\\{3\\} \\in A$；而 $\\{1, 2\\}$ 是子集，用 $\\subseteq$！',
      },
      {
        label: '$3 \\in A$',
        isCorrect: false,
        feedback: '陷阱！$A$ 裡面放的是裝著 $3$ 的盒子 $\\{3\\}$，而不是裸露的數字 $3$，所以 $3 \\notin A$！',
      },
    ],
  },
  {
    scenario: '寫程式時看到一段判斷式：`if (!(isAdmin || isVip))`（意思：不是「管理員或 VIP」）。',
    question: '根據笛摩根定律，它嚴格等價於哪一段程式碼？',
    choices: [
      {
        label: '`if (!isAdmin || !isVip)`',
        isCorrect: false,
        feedback: '忘記把中間的 `||`（聯集／或）翻轉成 `&&`（交集／且）了！這樣寫會讓管理員（但不是 VIP）也被誤判進去！',
      },
      {
        label: '`if (!isAdmin && !isVip)`',
        isCorrect: true,
        feedback: '完全正確！$(A \\cup B)^c = A^c \\cap B^c$：「不是（A 或 B）」等價於「既不是 A，而且也不是 B」！',
      },
    ],
  },
  {
    scenario: '自然數 $\\mathbb{N} = \\{1, 2, 3, \\dots\\}$ 和偶數集 $2\\mathbb{N} = \\{2, 4, 6, \\dots\\}$ 都是無窮集合。',
    question: '在康托（Cantor）的無限集合論中，這兩個集合的「大小（基數）」誰比較大？',
    choices: [
      {
        label: '自然數 $\\mathbb{N}$ 比較大，因為它包含奇數和偶數，是偶數的兩倍',
        isCorrect: false,
        feedback: '這是有限集合的直覺！在無窮集合中，只要能建立「一對一完全配對（Bijection）」，兩集合就一樣大！',
      },
      {
        label: '一樣大！因為 $n \\leftrightarrow 2n$ 可以完美一對一配對（都是可數無窮 $\\aleph_0$）',
        isCorrect: true,
        feedback: '答對了！這正是康托打破兩千年直覺的驚人發現：無窮集合可以跟自己的真子集一樣大；真正比 $\\mathbb{N}$ 嚴格更大的無窮是實數 $\\mathbb{R}$！',
      },
    ],
  },
];

export const SET_THEORY_TRAINER_EN: StrategyTrainerItem[] = [
  {
    scenario: 'Let $A = \\{1, 2, \\{3\\}\\}$ (notice that one element of $A$ is itself the set $\\{3\\}$!).',
    question: 'Which statement is **TRUE**?',
    choices: [
      {
        label: '$\\{1, 2\\} \\in A$',
        isCorrect: false,
        feedback: '$\\{1, 2\\}$ is a subset formed by two elements of $A$, not a single listed element—it should be $\\{1, 2\\} \\subseteq A$!',
      },
      {
        label: '$\\{3\\} \\in A$ and $\\{1, 2\\} \\subseteq A$',
        isCorrect: true,
        feedback: 'Spot on! $\\{3\\}$ is directly listed inside $A$ so $\\{3\\} \\in A$, while $\\{1, 2\\}$ is a subset so $\\{1, 2\\} \\subseteq A$!',
      },
      {
        label: '$3 \\in A$',
        isCorrect: false,
        feedback: 'Classic trap! $A$ contains the box $\\{3\\}$, not the bare number $3$, so $3 \\notin A$!',
      },
    ],
  },
  {
    scenario: 'In code, you see `if (!(isAdmin || isVip))`.',
    question: 'By De Morgan\'s Law, which expression is strictly equivalent?',
    choices: [
      {
        label: '`if (!isAdmin || !isVip)`',
        isCorrect: false,
        feedback: 'You forgot to flip `||` into `&&`! An admin who isn\'t a VIP would wrongly pass this check.',
      },
      {
        label: '`if (!isAdmin && !isVip)`',
        isCorrect: true,
        feedback: 'Exactly! $(A \\cup B)^c = A^c \\cap B^c$: "not (A or B)" means "neither A nor B"!',
      },
    ],
  },
  {
    scenario: 'Both natural numbers $\\mathbb{N} = \\{1, 2, 3, \\dots\\}$ and even numbers $2\\mathbb{N} = \\{2, 4, 6, \\dots\\}$ are infinite sets.',
    question: 'In Cantor\'s set theory, how do their sizes (cardinalities) compare?',
    choices: [
      {
        label: '$\\mathbb{N}$ is strictly larger because it has twice as many numbers',
        isCorrect: false,
        feedback: 'That intuition holds for finite sets, not infinite ones! Two sets have the same cardinality whenever a bijection (1-to-1 pairing) exists between them.',
      },
      {
        label: 'They have the exact same cardinality ($\\aleph_0$) via the bijection $n \\leftrightarrow 2n$',
        isCorrect: true,
        feedback: 'Correct! An infinite set can match its own proper subset 1-to-1; the real numbers $\\mathbb{R}$ are the first set strictly larger than $\\mathbb{N}$!',
      },
    ],
  },
];
