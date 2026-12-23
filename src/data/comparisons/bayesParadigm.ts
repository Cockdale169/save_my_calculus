import { MethodComparison, StrategyTrainerItem } from '../../types/curriculum';

export const BAYES_PARADIGM_ZH: MethodComparison = {
  badge: '統計學兩大陣營對決',
  title: '貝氏學派（Bayesian）vs. 頻率學派（Frequentist）：世界觀與使用時機',
  subtitle: '同樣都在算「機率」，為什麼統計學與 AI 領域分成兩大門派？一次搞懂先驗、後驗、p-value、信賴區間與可信區間的差別！',
  diagramType: 'bayes-update',
  leftName: '貝氏學派（Bayesian）',
  rightName: '頻率學派（Frequentist）',
  sharedCore:
    '兩大陣營都遵循相同的機率公理，也都依賴「數據的概似度 $P(\\text{資料} \\mid \\theta)$」。核心分歧在於對「機率是什麼」的詮釋，以及「要不要把事前知識（先驗）寫進公式裡」。',
  rows: [
    {
      dimension: '對「機率」的定義',
      leftValue: '機率是「對不確定事件的信念程度（Degree of Belief）」；即使是單一事件（如明天會不會下雨、這名病人有沒有生病），都能賦予機率。',
      rightValue: '機率是「在相同條件下重複實驗無限次後的長期相對頻率」（例如丟一萬次硬幣出現正面的比例）。',
    },
    {
      dimension: '未知參數 $\\theta$ 是什麼？',
      leftValue: '參數 $\\theta$ 本身被視為**隨機變數**，擁有機率分布：先給先驗分布 $P(\\theta)$，拿到數據後更新成後驗分布 $P(\\theta \\mid \\text{資料})$。',
      rightValue: '參數 $\\theta$ 是**固定但未知的常數**（沒有機率分布）；隨機的是「抽樣出來的數據」。',
    },
    {
      dimension: '核心推論工具',
      leftValue: '後驗機率 $P(H \\mid E)$、貝氏因子（Bayes Factor）、**95% 可信區間（Credible Interval）**——可直接說「真值有 95% 機率落在這個區間內」。',
      rightValue: '最大概似估計（MLE）、假設檢定 **$p$-value**、**95% 信賴區間（Confidence Interval）**——意思是「重複抽樣 100 次，約有 95 個區間會包到真值」。',
    },
    {
      dimension: '面對「小樣本」與「動態更新」',
      leftValue: '非常擅長！可自然融入專家知識或歷史盛行率，而且每多一筆新證據（如第二次快篩、即時感測器讀數）就能直接「序列更新」。',
      rightValue: '不需設定主觀先驗，客觀中立；但樣本數太少時估計不穩，且中途偷看數據提前停止實驗會破壞 $p$-value 的誤差控制。',
    },
    {
      dimension: '現代經典應用',
      leftValue: '臨床診斷 PPV、垃圾郵件過濾（Naive Bayes）、自駕車定位（卡爾曼／貝氏濾波器）、AI 貝氏最佳化、即時 A/B 測試。',
      rightValue: '大型第三期臨床雙盲試驗（FDA 法規標準）、工業品質管制、大規模民調抽樣檢定。',
    },
  ],
  whenToUseLeft: {
    title: '什麼時候特別適合「貝氏思維」？',
    triggers: [
      '需要根據**新證據持續更新判斷**（例如連做兩次快篩、機器人即時追蹤位置、線上廣告點擊率）。',
      '有可靠的**事前盛行率或領域知識**（例如罕見疾病基礎率 $1\\%$），忽略它會導致嚴重誤判。',
      '決策者想知道最直接的問題：「看到這份數據後，假設 $H$ 為真的機率是多少？」',
    ],
    summary: '關鍵優點：直覺符合人類學習模式（「舊信念 $\\times$ 新證據 $\\to$ 新信念」），且小樣本也能穩定推論。',
  },
  whenToUseRight: {
    title: '什麼時候特別適合「頻率學派」？',
    triggers: [
      '需要**高度客觀、避免主觀先驗爭議**的公開審核（例如新藥核准 FDA 臨床試驗、學術期刊標準檢定）。',
      '樣本量龐大且實驗可標準化重複執行（此時大量數據會讓貝氏與頻率結果趨於一致）。',
      '關注長期錯誤率控制（例如嚴格限制型一錯誤率 $\\alpha \\le 0.05$）。',
    ],
    summary: '關鍵優點：不依賴先驗假設、計算標準化、容易檢驗長期偽陽性率。',
  },
  quickTip:
    '一句話秒懂兩派：**頻率學派**算的是「假設沒病時，出現這份數據有多離譜 $P(\\text{資料}\\mid H_0)$」；**貝氏學派**反過來直接算「看到這份數據後，真的有病的機率有多高 $P(H \\mid \\text{資料})$」！',
};

export const BAYES_PARADIGM_EN: MethodComparison = {
  badge: 'Two Great Statistical Paradigms',
  title: 'Bayesian vs. Frequentist: Worldviews, Tools & When to Use Each',
  subtitle:
    'Both calculate probabilities—so why are statistics and AI divided into two major camps? Understand priors, posteriors, p-values, confidence intervals, and credible intervals at a glance!',
  diagramType: 'bayes-update',
  leftName: 'Bayesian Paradigm',
  rightName: 'Frequentist Paradigm',
  sharedCore:
    'Both camps obey the exact same probability axioms and rely on the data likelihood $P(\\text{Data} \\mid \\theta)$. They differ on what "probability" means and whether prior knowledge should enter the formula.',
  rows: [
    {
      dimension: 'Meaning of Probability',
      leftValue: 'Probability is a **degree of belief** about uncertainty—you can assign probabilities to one-off events (e.g., whether this patient has a disease or whether it rains tomorrow).',
      rightValue: 'Probability is the **long-run relative frequency** in infinitely repeated identical experiments (e.g., coin flips).',
    },
    {
      dimension: 'What Is the Parameter $\\theta$?',
      leftValue: '$\\theta$ is treated as a **random variable** with a probability distribution: start with a prior $P(\\theta)$ and update to a posterior $P(\\theta \\mid \\text{Data})$.',
      rightValue: '$\\theta$ is a **fixed, unknown constant** (not random); only the sampled data is random.',
    },
    {
      dimension: 'Signature Tools',
      leftValue: 'Posterior $P(H \\mid E)$, Bayes Factor, and **95% Credible Interval**—literally means "there is a 95% probability the true value lies in this interval."',
      rightValue: 'Maximum Likelihood (MLE), hypothesis test **$p$-values**, and **95% Confidence Interval**—means "95% of intervals built across repeated samples would trap the true value."',
    },
    {
      dimension: 'Small Data & Sequential Updating',
      leftValue: 'Excels! Naturally incorporates domain knowledge or prevalence, and updates seamlessly as each new piece of evidence arrives.',
      rightValue: 'Avoids subjective priors; however, small samples are noisy, and peeking at data mid-experiment invalidates standard $p$-value guarantees.',
    },
    {
      dimension: 'Modern Applications',
      leftValue: 'Clinical PPV, spam filtering (Naive Bayes), robotics/autonomous localization (Kalman/Bayes filters), Bayesian optimization in AI, continuous A/B testing.',
      rightValue: 'Large Phase III randomized clinical trials (FDA regulatory standard), industrial quality control, standardized polling.',
    },
  ],
  whenToUseLeft: {
    title: 'When Bayesian Thinking Shines',
    triggers: [
      'You need to **continuously update beliefs** as new evidence streams in (serial screening tests, robot tracking, live A/B testing).',
      'Reliable **base rates or domain knowledge** exist (e.g., $1\\%$ disease prevalence) that would cause huge errors if ignored.',
      'Decision-makers want the direct answer: "Given this data, how likely is hypothesis $H$ to be true?"',
    ],
    summary: 'Strength: Mirrors rational human learning ("Old Belief $\\times$ New Evidence $\\to$ New Belief") and stays stable on small samples.',
  },
  whenToUseRight: {
    title: 'When Frequentist Methods Shine',
    triggers: [
      'Public regulatory decisions requiring **objectivity without subjective priors** (e.g., FDA drug approvals, standardized journal tests).',
      'Large sample sizes under repeatable protocols (with huge data, Bayesian and Frequentist answers converge anyway).',
      'Strict control of long-run error rates (e.g., guaranteeing Type I error $\\alpha \\le 0.05$).',
    ],
    summary: 'Strength: Prior-free, standardized procedures with clear long-run false-positive guarantees.',
  },
  quickTip:
    'One-line contrast: **Frequentists** ask "If $H_0$ is true, how extreme is this data? $P(\\text{Data} \\mid H_0)$"; **Bayesians** flip it to ask "Given this data, how likely is $H$? $P(H \\mid \\text{Data})$"!',
};

export const BAYES_TRAINER_ZH: StrategyTrainerItem[] = [
  {
    scenario: '法庭上檢察官說：「隨機一個無辜者剛好符合這份 DNA 的機率只有百萬分之一（$P(E \\mid \\text{無辜}) = 10^{-6}$），所以嫌犯無辜的機率只有百萬分之一！」',
    question: '檢察官犯了哪一個經典貝氏謬誤？',
    choices: [
      {
        label: '沒錯，兩個機率完全一樣',
        isCorrect: false,
        feedback: '這是著名的「檢察官謬誤（Prosecutor\'s Fallacy）」！把 $P(E \\mid \\text{無辜})$ 直接當成 $P(\\text{無辜} \\mid E)$。若城市有 $500$ 萬人口，約有 $5$ 個無辜者也符合 DNA，在無其他證據時，單靠 DNA 比對抓到的人其實超過 $80\\%$ 可能是無辜的！',
      },
      {
        label: '條件倒置＋忽略基礎率（檢察官謬誤）',
        isCorrect: true,
        feedback: '完全正確！$P(E \\mid \\text{無辜}) \\neq P(\\text{無辜} \\mid E)$。必須結合城市人口的先驗基礎率與其他線索，透過貝氏定理才能算出嫌犯真正有罪的後驗機率！',
      },
    ],
  },
  {
    scenario: '某罕見病盛行率 $1\\%$，受檢者第一次快篩陽性後，經貝氏計算患病機率升為 $8.76\\%$。醫生安排做第二次**完全獨立**的同款快篩且又呈陽性。',
    question: '計算第二次陽性後的患病機率時，新的「先驗機率」應該代多少？',
    choices: [
      {
        label: '仍然代原本的盛行率 $1\\%$',
        isCorrect: false,
        feedback: '如果還代 $1\\%$，就白白浪費了第一次檢驗已經獲得的資訊！兩次獨立陽性代表證據變強很多。',
      },
      {
        label: '把第一次算出的後驗 $8.76\\%$ 當作第二次的新先驗！',
        isCorrect: true,
        feedback: '答對了！這就是貝氏「序列更新（Sequential Updating）」的核心精神——昨天的後驗就是今天的先驗。代入 $8.76\\%$ 後，第二次陽性的患病機率會一口氣飆升到約 $47.7\\%$！',
      },
    ],
  },
];

export const BAYES_TRAINER_EN: StrategyTrainerItem[] = [
  {
    scenario: 'In court, a prosecutor claims: "The chance a random innocent person matches this DNA is 1 in a million ($P(E \\mid \\text{Innocent}) = 10^{-6}$), so there is only a 1-in-a-million chance the defendant is innocent!"',
    question: 'Which classic Bayesian fallacy did the prosecutor commit?',
    choices: [
      {
        label: 'None—the two probabilities are identical',
        isCorrect: false,
        feedback: 'This is the famous Prosecutor\'s Fallacy! Confusing $P(E \\mid \\text{Innocent})$ with $P(\\text{Innocent} \\mid E)$. In a city of 5 million people, about 5 innocent people also match—without other evidence, a cold DNA hit alone could still be $>80\\%$ likely to be innocent!',
      },
      {
        label: 'Transposed conditional + base-rate neglect (Prosecutor\'s Fallacy)',
        isCorrect: true,
        feedback: 'Spot on! $P(E \\mid \\text{Innocent}) \\neq P(\\text{Innocent} \\mid E)$. You must combine the population base rate and other evidence via Bayes\' Theorem to get the posterior probability of guilt.',
      },
    ],
  },
  {
    scenario: 'For a $1\\%$ prevalence disease, a patient tests positive once and their posterior probability rises to $8.76\\%$. They take a second **independent** test of the same kind and test positive again.',
    question: 'What should be used as the new prior probability for the second test?',
    choices: [
      {
        label: 'Still use the original $1\\%$ prevalence',
        isCorrect: false,
        feedback: 'Reusing $1\\%$ throws away the evidence already gained from the first positive test!',
      },
      {
        label: 'Use the first posterior ($8.76\\%$) as the second prior!',
        isCorrect: true,
        feedback: 'Exactly! That is Sequential Bayesian Updating—"yesterday\'s posterior is today\'s prior." Plugging in $8.76\\%$ jumps the disease probability to about $47.7\\%$!',
      },
    ],
  },
];
