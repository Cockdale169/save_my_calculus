import { MethodComparison, StrategyTrainerItem } from '../../types/curriculum';

export const EXPECTED_VALUE_CROSS_FIELD_ZH: MethodComparison = {
  badge: '跨領域應用總覽＆何時不能只看期望值',
  title: '期望值的跨領域演進：從高中算平均到金融、物理與 AI 的核心引擎',
  subtitle: '高中學的 $E(X)=\\sum x_i p_i$ 絕不只是算抽獎！看它如何一路延伸到保險、金融、量子物理與現代 AI，並學會辨認「只看期望值會踩雷」的情境。',
  leftName: '各領域實戰應用（從離散到連續）',
  rightName: '進階演化與風險修正（期望效用 & 變異數）',
  sharedCore:
    '不論形式是離散加總 $\\sum x_i p_i$ 還是微積分連續積分 $\\int x f(x)\\,dx$，期望值的本質永遠是「在所有可能結果中，按發生機率加權後的長期重心」。',
  rows: [
    {
      dimension: '保險精算與醫療決策',
      leftValue: '**純保費定價** $= \\sum (\\text{理賠金額} \\times \\text{事故率})$；臨床醫學用「品質調整生命年（QALY）期望值」比較手術與藥物療法的長期效益。',
      rightValue: '個人買保險明明「淨期望金錢為負」，為什麼還該買？因為**風險趨避（效用凹向下）**：花小錢避開無法承受的破產／重大醫療風險，期望效用反而更高！',
    },
    {
      dimension: '金融工程與投資組合',
      leftValue: '股票與債券的**期望報酬率 $E(R)$**；衍生性商品（如選擇權）透過「風險中立期望值 $e^{-rT}E^Q[\\max(S_T-K,0)]$」精準定價。',
      rightValue: '馬可維茲現代投資組合理論指出：不能只追求高 $E(R)$，必須同時控制波動風險（**變異數 $\\text{Var}(R)$**）與最大回撤。',
    },
    {
      dimension: '物理學（統計力學 & 量子力學）',
      leftValue: '氣體溫度正比於分子動能的期望值 $E[\\frac{1}{2}mv^2]$；量子力學中對粒子測量位置或能量，多次重複實驗的平均值即波函數期望值 $\\langle \\psi \\mid \\hat{A} \\mid \\psi \\rangle$。',
      rightValue: '單次量子測量結果具有內稟隨機性，但大量相同系統的統計結果會嚴格收斂到算符期望值（大數法則與系綜平均）。',
    },
    {
      dimension: '資訊科學與現代 AI',
      leftValue: '**強化學習（RL，如 AlphaGo、自駕車、ChatGPT RLHF）**的核心目標就是最大化累積折扣獎勵的期望值 $E[\\sum \\gamma^t r_t]$；深度學習訓練也在最小化「期望損失（Expected Loss）」。',
      rightValue: '真實 AI 常結合**條件期望 $E[Y \\mid X]$**（迴歸預測本質上就是在估計條件期望值！）與風險敏感策略（避免極端壞結果）。',
    },
    {
      dimension: '賽局論與行為經濟學',
      leftValue: '混合策略納許均衡讓對手無論出哪招的期望收益都相等；商業 A/B 測試用期望轉換收益評估新功能是否上線。',
      rightValue: '**聖彼得堡悖論**證明人類決策看的是「期望效用 $E[u(X)]$」而非單純金錢期望值（$100$ 萬的邊際快樂小於第一桶金）。',
    },
  ],
  whenToUseLeft: {
    title: '什麼時候「直接看期望值」最有效？',
    triggers: [
      '試驗可以**大量重複**（如保險公司承保十萬張保單、電商每天十萬次曝光、賭場莊家），大數法則保證長期平均貼近 $E(X)$。',
      '單次損益佔總資產比例很小，不會造成「一次輸光就出局」的破產風險。',
      '評估演算法平均時間複雜度（如 Quicksort 期望時間 $O(n\\log n)$）或 AI 模型的平均損失。',
    ],
    summary: '口訣：可重複、輸得起、求長期平均 $\\Rightarrow$ 期望值就是最強羅盤！',
  },
  whenToUseRight: {
    title: '什麼時候「不能只看期望值」？',
    triggers: [
      '**一次定生死的高風險決策**（例如把全部身家押在 $90\\%$ 翻倍、$10\\%$ 歸零的賭局，雖然期望報酬高，但破產就無法重來）。',
      '存在**極端尾端事件**（如重大疾病、火災、聖彼得堡悖論），必須搭配**變異數 $\\text{Var}(X)$** 與**期望效用 $E[u(X)]$** 一起評估。',
      '兩個方案期望值相同時，須比較波動大小（例如穩定拿 $100$ 元 vs. 隨機拿 $0$ 或 $200$ 元）。',
    ],
    summary: '口訣：輸不起、單次重壓、有破產風險 $\\Rightarrow$ 必須看「期望效用」與「風險變異」！',
  },
  quickTip:
    '期望值是「**長期平均重心**」，不是「下一次一定會出現的數字」；小額可重複看 $E(X)$，攸關生死或破產要看 $E[u(X)]$ 與 $\\text{Var}(X)$！',
};

export const EXPECTED_VALUE_CROSS_FIELD_EN: MethodComparison = {
  badge: 'Cross-Field Applications & Beyond Raw EV',
  title: 'Expected Value Across Disciplines: From High-School Averages to Finance, Physics & AI',
  subtitle:
    'High-school $E(X)=\\sum x_i p_i$ is far more than lottery math! See how it evolved into insurance, finance, quantum physics, and modern AI—and learn when raw expected value alone is not enough.',
  leftName: 'Cross-Disciplinary Applications (Discrete → Continuous)',
  rightName: 'Advanced Extensions & Risk Adjustments (Utility & Variance)',
  sharedCore:
    'Whether written as a discrete sum $\\sum x_i p_i$ or a continuous calculus integral $\\int x f(x)\\,dx$, expected value is always the probability-weighted center of mass across all possible outcomes.',
  rows: [
    {
      dimension: 'Actuarial Insurance & Medical Decisions',
      leftValue: '**Pure premium pricing** $= \\sum (\\text{payout} \\times \\text{claim probability})$; clinical decision analysis compares surgeries vs. medications via expected QALYs (Quality-Adjusted Life Years).',
      rightValue: 'Why buy insurance when your net monetary EV is negative? Because of **risk aversion (concave utility)**: paying a small known fee to avoid catastrophic loss increases **Expected Utility**!',
    },
    {
      dimension: 'Financial Engineering & Portfolios',
      leftValue: 'Expected return $E(R)$ of assets; derivative options are priced via risk-neutral expectation $e^{-rT}E^Q[\\max(S_T-K,0)]$.',
      rightValue: 'Markowitz Modern Portfolio Theory shows you cannot maximize $E(R)$ alone—you must balance return against volatility (**variance $\\text{Var}(R)$**) and drawdown risk.',
    },
    {
      dimension: 'Physics (Statistical & Quantum Mechanics)',
      leftValue: 'Gas temperature is proportional to expected molecular kinetic energy $E[\\frac{1}{2}mv^2]$; in quantum mechanics, average measurements equal the wavefunction expectation value $\\langle \\psi \\mid \\hat{A} \\mid \\psi \\rangle$.',
      rightValue: 'Single quantum outcomes are intrinsically random, yet repeated ensemble measurements strictly converge to the operator expectation value.',
    },
    {
      dimension: 'Computer Science & Modern AI',
      leftValue: '**Reinforcement Learning (AlphaGo, robotics, ChatGPT RLHF)** maximizes expected cumulative discounted reward $E[\\sum \\gamma^t r_t]$; deep learning minimizes Expected Loss.',
      rightValue: 'Regression models estimate **conditional expectation $E[Y \\mid X]$**, and safety-critical AI uses risk-sensitive objectives to prevent catastrophic tail outcomes.',
    },
    {
      dimension: 'Game Theory & Behavioral Economics',
      leftValue: 'Mixed-strategy Nash equilibria equalize opponent expected payoffs; A/B testing evaluates expected conversion lift.',
      rightValue: 'The **St. Petersburg Paradox** revealed humans maximize **Expected Utility $E[u(X)]$** rather than raw dollars (diminishing marginal utility of wealth).',
    },
  ],
  whenToUseLeft: {
    title: 'When Raw Expected Value Works Best',
    triggers: [
      'Trials repeat **many times** (an insurer writing 100,000 policies, e-commerce traffic, casino house edge), where the Law of Large Numbers guarantees averages converge to $E(X)$.',
      'Each stake is small relative to total wealth, with no risk of ruin.',
      'Analyzing average algorithm runtime (e.g., Quicksort $O(n\\log n)$) or average AI model loss.',
    ],
    summary: 'Rule: Repeatable + affordable downside $\\Rightarrow$ Expected Value is your sharpest compass!',
  },
  whenToUseRight: {
    title: 'When Raw Expected Value Is Not Enough',
    triggers: [
      '**One-shot high-stakes decisions** (e.g., betting your entire net worth on a $90\\%$ double / $10\\%$ wipeout bet—high EV, but ruin ends the game).',
      'Extreme tail risks (major illness, fire, St. Petersburg Paradox), requiring **Variance $\\text{Var}(X)$** and **Expected Utility $E[u(X)]$**.',
      'Comparing two options with identical EV but very different volatility (guaranteed $100$ vs. $50/50$ chance of $0$ or $200$).',
    ],
    summary: 'Rule: High stakes + risk of ruin $\\Rightarrow$ Evaluate Expected Utility and Variance alongside EV!',
  },
  quickTip:
    'Expected value is the **long-run center of mass**, not necessarily a value that happens on a single try; use $E(X)$ for repeatable decisions, and add $E[u(X)]$ + $\\text{Var}(X)$ when risk of ruin matters!',
};

export const EXPECTED_VALUE_TRAINER_ZH: StrategyTrainerItem[] = [
  {
    scenario: '某保險公司販售一年期意外險，保費 $3{,}600$ 元，平均每張保單的期望理賠支出為 $3{,}000$ 元（代表保戶的淨金錢期望值是 $-600$ 元）。',
    question: '從期望值與期望效用觀點，保戶為什麼仍應該買保險？',
    choices: [
      {
        label: '因為淨金錢期望值是負的，所以買保險絕對不划算',
        isCorrect: false,
        feedback: '這是只看單純金錢期望值 $E(X)$ 的盲點！對個人而言，重大意外是「輸不起的極端風險」，並非可重複十萬次的賭局。',
      },
      {
        label: '因為花小額確定保費可避開無法承受的重大財務衝擊，提升「期望效用」',
        isCorrect: true,
        feedback: '完全正確！保險公司靠大量保單的大數法則賺取正期望利潤，而個人則是透過轉移極端尾端風險來提高「期望效用 $E[u(X)]$」，這正是雙贏的數學基礎！',
      },
    ],
  },
  {
    scenario: '從 $52$ 張撲克牌中不放回連抽 $5$ 張（各次抽取之間**並不獨立**！），想算抽到紅心張數的期望值。',
    question: '可以直接把每張抽到紅心的期望值相加 $5 \\times \\frac{13}{52} = 1.25$ 嗎？',
    choices: [
      {
        label: '可以！期望值的線性性質 $E(X_1+\\cdots+X_5)=\\sum E(X_i)$ 不需要獨立也成立',
        isCorrect: true,
        feedback: '太神了！這就是期望值最威猛的性質——「線性性質不需要獨立性」！不用辛苦算超幾何分布，一秒就算出 $1.25$ 張！',
      },
      {
        label: '不行，因為不放回抽樣不獨立，不能直接相加',
        isCorrect: false,
        feedback: '變異數 $\\text{Var}(X+Y)$ 才需要獨立才能直接相加；**期望值 $E(X+Y) = E(X) + E(Y)$ 永遠成立，無論是否獨立！**',
      },
    ],
  },
];

export const EXPECTED_VALUE_TRAINER_EN: StrategyTrainerItem[] = [
  {
    scenario: 'An annual accident insurance policy costs $3,600$, while the expected payout per policy is $3,000$ (so the buyer\'s net monetary EV is $-600$).',
    question: 'From an expected value & utility standpoint, why is buying insurance still rational?',
    choices: [
      {
        label: 'Because net monetary EV is negative, buying insurance is always irrational',
        isCorrect: false,
        feedback: 'That misses the core lesson of Expected Utility! For an individual, a catastrophic accident is a one-shot ruin risk, not a repeatable small bet.',
      },
      {
        label: 'Paying a small fixed premium avoids unbearable catastrophic loss, raising Expected Utility',
        isCorrect: true,
        feedback: 'Spot on! The insurer relies on the Law of Large Numbers across thousands of policies, while the buyer eliminates tail risk to maximize Expected Utility $E[u(X)]$—a mathematical win-win!',
      },
    ],
  },
  {
    scenario: 'You draw $5$ cards **without replacement** from a $52$-card deck (draws are NOT independent). You want the expected number of hearts.',
    question: 'Can you simply add the expected value of each draw: $5 \\times \\frac{13}{52} = 1.25$?',
    choices: [
      {
        label: 'Yes! Linearity of Expectation $E(X_1+\\cdots+X_5)=\\sum E(X_i)$ holds even without independence',
        isCorrect: true,
        feedback: 'Brilliant! Linearity of expectation is one of probability\'s greatest superpowers—it does NOT require independence, giving $1.25$ hearts in one second!',
      },
      {
        label: 'No, because drawing without replacement is dependent',
        isCorrect: false,
        feedback: 'Variance $\\text{Var}(X+Y)$ requires independence to add directly, but **Expected Value $E(X+Y) = E(X) + E(Y)$ ALWAYS holds, independent or not!**',
      },
    ],
  },
];
