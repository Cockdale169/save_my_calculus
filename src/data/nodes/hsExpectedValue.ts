import { KnowledgeNode } from '../../types/curriculum';
import {
  EXPECTED_VALUE_CROSS_FIELD_ZH,
  EXPECTED_VALUE_TRAINER_ZH,
} from '../comparisons/expectedValueCrossField';

export const hsExpectedValue: KnowledgeNode = {
  id: 'HS-EXPECTED-VALUE',
  moduleId: 'M01',
  title: '期望值：高中基礎、演進史與跨領域應用',
  englishTitle: 'Expected Value: Foundations, Evolution & Cross-Field Applications',
  courseTags: ['HS', 'BRIDGE', 'C2', 'APP'],
  weeks: { C2: [10] },
  priority: 'P0',
  difficulty: 'L1',
  prerequisites: ['HS-DIAG-ALGEBRA'],
  related: ['C2-PROB-BAYES', 'C2-RV-DISCRETE', 'C2-RV-CONTINUOUS'],
  nextNodes: ['C2-RV-DISCRETE', 'C2-RV-CONTINUOUS'],
  learningObjectives: [
    '掌握高中離散期望值 E(X) = ∑ x_i p_i 的直覺（機率加權平均與重心）與公平遊戲判斷',
    '熟練運用期望值的線性性質 E(aX+b) = aE(X)+b 與 E(X+Y) = E(X)+E(Y)（不需獨立！）',
    '理解期望值從 1654 分賭注問題、大數法則、聖彼得堡悖論（期望效用）到連續積分 ∫xf(x)dx 的歷史演進',
    '認識期望值在保險精算、金融工程、生醫決策、量子物理與現代 AI 強化學習中的核心應用',
  ],
  contentStatus: 'verified',
  sections: {
    oneLineSummary:
      '期望值 $E(X) = \\sum x_i p_i$ 就是把每個可能結果乘上發生機率再加起來的「長期平均重心」——它是高中機率的核心，更是銜接大學連續積分期望、金融定價與現代 AI 的起點！',
    problemSolved:
      '面對不確定的未來（例如抽獎是否划算、保險保費該定多少、兩種醫療方案哪個長期效益較高），我們需要一個客觀數字來衡量「如果重複做很多次，平均每次會得到多少」，期望值正是解決不確定決策的第一把尺。',
    intuition:
      '想像把每個可能點數 $x_i$ 當作數線上的位置，把對應機率 $p_i$ 當作擺在那個位置的「重量」；期望值 $E(X)$ 就是讓整條數線剛好**平衡不倒的支點（重心）**！例如丟公正骰子 $1\\sim 6$ 點各佔 $\\frac{1}{6}$，重心剛好在正中間 $3.5$——即使單次永遠擲不出 $3.5$，連擲一萬次的平均點數一定會緊緊貼近 $3.5$。',
    juniorGuide: {
      analogyTitle: '加權成績平均的機率版：分數 × 權重（機率）全部加起來！',
      analogyStory:
        '國中小算段考加權平均時，是把「各科分數 $\\times$ 學分比例」加起來。高中「期望值」一模一樣：只是把「分數」換成「可能拿到的獎金或數值 $x_i$」，把「學分比例」換成「發生機率 $p_i$」，全部乘完相加就搞定！',
      visualType: 'prob',
      stepByStepDecode: [
        { symbol: '$E(X)$ 或 $\\mu$', plainMeaning: '隨機變數 $X$ 的期望值（長期重複實驗的理論平均數）' },
        { symbol: '$\\sum x_i p_i$', plainMeaning: '把每一種可能結果 $x_i$ 乘上它的發生機率 $p_i$，全部加總' },
      ],
    },
    symbolRules: [
      {
        symbol: '$E(X) = \\sum_{i=1}^n x_i p_i$',
        readAs: '隨機變數 $X$ 的期望值等於各結果與機率乘積之總和',
        grammarRule: '所有可能情況的機率總和必須等於 $1$（$\\sum p_i = 1$）；若問「淨利期望值」，別忘記扣掉成本（或直接把每項結果先減成本）！',
        metaphor: '就像數線上擺了幾顆不同重量的球，找出剛好能撐住整根尺的支點位置。',
        avoidConfusion: '期望值不一定是會實際出現的數值（如骰子期望值 $3.5$）；也切勿忘記算進「沒中獎（$0$ 元）」的機率讓總機率等於 $1$！',
      },
      {
        symbol: '$E(aX + b) = aE(X) + b$',
        readAs: '線性變換的期望值等於原本期望值做同樣的線性變換',
        grammarRule: '把每個結果乘上 $a$ 倍再加 $b$，平均重心也會同步放大 $a$ 倍再平移 $b$。',
        metaphor: '全班成績乘以 $1.1$ 再加 $5$ 分，班平均當然也是原本平均乘以 $1.1$ 再加 $5$ 分！',
        avoidConfusion: '注意：$E(X^2) \\neq [E(X)]^2$！線性性質只適用一次式 $aX+b$，平方不能直接把 $E$ 拆進去。',
      },
    ],
    visualSteps: [
      {
        stepTitle: '列出所有互斥結果 $x_i$ 與對應機率 $p_i$',
        metaphor: '把彩券所有獎項（包含銘謝惠顧 $0$ 元）列成一張清楚的兩列表格。',
        appliedExample: '頭獎 $1000$ 元（$1\\%$）、貳獎 $200$ 元（$10\\%$）、沒中 $0$ 元（$89\\%$）。',
        diagramType: 'observe',
        formulaHint: '檢查 $\\sum p_i = 0.01 + 0.10 + 0.89 = 1$',
      },
      {
        stepTitle: '逐項相乘 $x_i p_i$ 再全部加總',
        metaphor: '把每個獎項的「金額 $\\times$ 權重」算出來加總，得到毛期望值。',
        appliedExample: '$E(X) = 1000(0.01) + 200(0.10) + 0(0.89) = 10 + 20 = 30$ 元。',
        diagramType: 'calculate',
        formulaHint: '$E(X) = \\sum x_i p_i$',
      },
      {
        stepTitle: '扣除成本算淨利，判斷是否公平',
        metaphor: '買一張彩券花 $50$ 元、平均只拿回 $30$ 元，長期每買一張虧 $20$ 元。',
        appliedExample: '淨期望值 $= 30 - 50 = -20$ 元（公平票價應為 $30$ 元）。',
        diagramType: 'verify',
        formulaHint: '$E(X - c) = E(X) - c$',
      },
    ],
    mathEvolution: [
      {
        stage: '第一代（1654 帕斯卡・費馬 → 1657 惠更斯）：從「分賭注問題」誕生期望值',
        question: '兩位賭徒約好先贏三局者拿走全部獎金，但賭局在 $2:1$ 時突然被迫中止，獎金該怎麼公平分配？',
        breakthrough:
          '1654 年帕斯卡（Blaise Pascal）與費馬（Pierre de Fermat）透過書信解開分賭注問題，奠定現代機率論；1657 年荷蘭科學家惠更斯（Christiaan Huygens）在史上第一本機率論專著《論賭博中的計算》中，正式把「未來各種可能獎金按機率加權的公平價值」命名為期望值（Expectation）！',
      },
      {
        stage: '第二代（1713 大數法則 & 1738 聖彼得堡悖論）：從「賭桌」走向「精算與經濟學」',
        question: '① 期望值跟真實世界的重複實驗有什麼關係？② 如果一個遊戲的理論期望獎金是「無限大」，你願意花一百萬玩嗎？',
        breakthrough:
          '1713 年雅各布・白努利證明「大數法則」：重複次數夠多時，實際平均必定收斂到期望值，讓保險業得以精算定價！1738 年丹尼爾・白努利針對「聖彼得堡悖論」提出革命性的「期望效用理論（Expected Utility）」：人類重視的是金錢帶來的滿足感 $E[u(X)]$，而非純金錢期望值——開啟現代經濟學與風險管理！',
      },
      {
        stage: '第三代（19～20 世紀微積分與測度論）：從離散加總 $\\sum$ 進化到連續積分 $\\int x f(x)\\,dx$ 與條件期望',
        question: '當隨機變數不再是離散點數，而是連續的時間、身高或股價時，怎麼算期望值？',
        breakthrough:
          '結合微積分黎曼積分（與現代勒貝格測度論），離散加總 $\\sum x_i p_i$ 無縫升級為連續期望值 $E(X) = \\int_{-\\infty}^{\\infty} x f(x)\\,dx$；並發展出「條件期望值 $E[X \\mid Y]$」與「鞅（Martingale）」，成為微積分（二）連續隨機變數與現代金融隨機微積分的基石！',
      },
      {
        stage: '第四代（20 世紀中葉至今）：統治金融、量子物理與現代 AI 的核心引擎',
        question: '今天的高科技與自然科學，還需要期望值嗎？',
        breakthrough:
          '期望值無所不在！金融選擇權定價（Black–Scholes 風險中立期望）、量子力學觀測量預測值 $\\langle \\psi \\mid \\hat{A} \\mid \\psi \\rangle$、統計力學氣體溫度、醫療 QALY 決策，到當今 AI 強化學習（AlphaGo、ChatGPT RLHF）最大化累積期望獎勵 $E[\\sum \\gamma^t r_t]$，全都是期望值的延伸！',
      },
    ],
    methodComparison: EXPECTED_VALUE_CROSS_FIELD_ZH,
    strategyTrainer: EXPECTED_VALUE_TRAINER_ZH,
    definition:
      '設離散隨機變數 $X$ 的可能取值為 $x_1, x_2, \\dots, x_n$，對應發生機率為 $p_1, p_2, \\dots, p_n$（滿足 $p_i \\ge 0$ 且 $\\sum_{i=1}^n p_i = 1$），則 $X$ 的**期望值（Expected Value）**定義為 $E(X) = \\sum_{i=1}^n x_i p_i$。若為連續隨機變數（微積分二延伸），則以積分定義為 $E(X) = \\int_{-\\infty}^{\\infty} x f(x)\\,dx$。',
    formulas: [
      {
        name: '離散期望值與連續期望值（銜接微積分二）',
        latex: 'E(X) = \\sum_{i=1}^n x_i p_i \\qquad \\xrightarrow{\\text{連續化}} \\qquad E(X) = \\int_{-\\infty}^{\\infty} x f(x)\\,dx',
        variables: [
          '$x_i$：第 $i$ 種可能出現的數值',
          '$p_i = P(X = x_i)$：出現 $x_i$ 的機率（滿足 $\\sum p_i = 1$）',
          '$f(x)$：連續隨機變數的機率密度函數（pdf）',
        ],
        conditions: '所有互斥結果的機率總和必為 $1$；無窮級數或廣義積分須絕對收斂，期望值才存在。',
        commonMisuse: '忘記把「沒中獎（$0$ 元）」計入分母機率檢核，或把票價重複扣兩次。',
      },
      {
        name: '期望值的線性性質（最強速算神器！）',
        latex: 'E(aX + b) = aE(X) + b, \\qquad E(X + Y) = E(X) + E(Y)',
        variables: [
          '$a, b$：任意常數（縮放倍率與平移量）',
          '$X, Y$：任意兩個隨機變數（**不需要獨立！**）',
        ],
        conditions: '只要 $E(X)$ 與 $E(Y)$ 存在即永遠成立——即使 $X$ 與 $Y$ 彼此相依（例如不放回抽牌）也完全成立！',
        commonMisuse: '誤以為「不獨立就不能相加」；或錯誤推廣成 $E(XY) = E(X)E(Y)$（乘積才需要獨立！）。',
      },
    ],
    geometricMeaning:
      '將機率分布畫成長條圖時，期望值 $E(X)$ 就是整個圖形的「水平重心（Center of Mass）」。對稱分布（如公正骰子、常態分布）的期望值就在對稱軸上；右偏分布（如收入分布，少數極端富豪拉高平均）的期望值會被拉向右側而高於中位數。',
    solvingSteps: [
      '明確定義隨機變數 $X$ 代表什麼（例如「單次抽獎獲得的獎金」或「淨利」）。',
      '列出 $X$ 所有可能取值 $x_i$ 與機率 $p_i$，並先檢查 $\\sum p_i = 1$。',
      '計算 $E(X) = \\sum x_i p_i$；若求淨期望值，再減去固定成本 $c$（或直接用 $E(aX+b)$）。',
      '若題目為「多個隨機變數相加」（如連猜 20 題、不放回抽 5 張牌），優先用線性性質 $E(\\sum X_i) = \\sum E(X_i)$ 秒殺！',
    ],
    workedExamples: [
      {
        id: 'ex-ev-1',
        category: 'basic',
        title: '基礎題：抽獎彩券期望值與「公平票價」判斷',
        problem: '某公益摸彩每張彩券售價 $50$ 元，中獎機率如下：頭獎 $1{,}000$ 元（$1\\%$）、貳獎 $200$ 元（$10\\%$），其餘銘謝惠顧（$0$ 元）。求每張彩券的期望獎金、淨期望利潤與公平售價。',
        given: '獎金與機率：$(1000, 0.01)$、$(200, 0.10)$、$(0, 0.89)$；票價 $50$ 元',
        find: '期望獎金 $E(X)$、淨期望利潤 $E(X-50)$ 與公平售價',
        steps: [
          { expression: '0.01 + 0.10 + 0.89 = 1', reason: '先確認所有互斥結果機率總和為 $1$。' },
          { expression: 'E(X) = 1000(0.01) + 200(0.10) + 0(0.89) = 10 + 20 + 0 = 30\\text{ 元}', reason: '套用期望值定義，算出每張彩券平均能拿回 $30$ 元。' },
          { expression: 'E(X - 50) = E(X) - 50 = 30 - 50 = -20\\text{ 元}', reason: '利用線性性質扣除票價 $50$ 元，得長期每張淨虧 $20$ 元（公平票價應為 $30$ 元）。' },
        ],
        answer: '期望獎金 $30$ 元、淨期望利潤 $-20$ 元、公平售價 $30$ 元',
        verificationNote: '想像發行 $100$ 張彩券：總收入 $5{,}000$ 元，發出 $1$ 張頭獎 $1{,}000$ 元＋$10$ 張貳獎 $2{,}000$ 元＝總獎金 $3{,}000$ 元，平均每張拿回 $30$ 元，完全吻合！',
      },
      {
        id: 'ex-ev-2',
        category: 'course_style',
        title: '精算應用題：保險公司如何用期望值定價一年期意外險？',
        problem: '某保險公司推出一年期意外險：輕度理賠 $100{,}000$ 元（發生率 $2\\%$）、重度理賠 $500{,}000$ 元（發生率 $0.2\\%$），其餘平安無事（理賠 $0$ 元）。若保費定為 $3{,}600$ 元，求保險公司每張保單的期望理賠成本與期望利潤。',
        given: '理賠與機率：$(100000, 0.02)$、$(500000, 0.002)$、$(0, 0.978)$；保費 $3600$ 元',
        find: '期望理賠成本與每張保單期望利潤',
        steps: [
          { expression: 'E(\\text{理賠}) = 100000(0.02) + 500000(0.002) + 0(0.978) = 2000 + 1000 = 3000\\text{ 元}', reason: '計算每張保單的純保費（期望理賠支出）。' },
          { expression: 'E(\\text{公司利潤}) = 3600 - 3000 = 600\\text{ 元}', reason: '保費收入減去期望理賠成本即為每張保單的期望毛利（靠大數法則承保大量保單穩定獲利）。' },
        ],
        answer: '期望理賠成本 $3{,}000$ 元；每張保單期望利潤 $600$ 元',
        verificationNote: '雖然保戶淨金錢期望為 $-600$ 元，但個人透過保險轉移了 $50$ 萬元的重大風險，依期望效用理論仍具高度價值！',
      },
      {
        id: 'ex-ev-3',
        category: 'biomedical',
        title: '生醫決策與線性性質：治療方案 QALY 評估 & 選擇題猜題速算',
        problem: '1) 臨床上比較兩種療法：手術 A 有 $80\\%$ 機率獲得 $10$ 個品質調整生命年（QALY）、$20\\%$ 機率僅獲 $2$ 個 QALY；保守藥物 B 穩定獲得 $7.5$ 個 QALY。何者期望 QALY 較高？2) 若一份 $20$ 題的四選一選擇題全部隨機亂猜，期望答對幾題？',
        given: '1) $A$: $(10, 0.8), (2, 0.2)$ vs. $B$: $7.5$；2) $20$ 題，每題猜對機率 $0.25$',
        find: '$E(A)$ 與 $E(B)$ 比較；隨機猜對的期望題數',
        modelAssumptions: '簡化臨床決策模型：假設兩方案短期風險偏好中立且 QALY 權重已涵蓋生活品質差異。',
        steps: [
          { expression: 'E(A) = 10(0.8) + 2(0.2) = 8 + 0.4 = 8.4\\text{ QALYs} > E(B) = 7.5\\text{ QALYs}', reason: '手術 A 的長期期望 QALY 較高（但實務上仍須與病人討論 $20\\%$ 低成效風險）。' },
          { expression: 'E(X) = E(X_1 + X_2 + \\cdots + X_{20}) = \\sum_{i=1}^{20} E(X_i) = 20 \\times 0.25 = 5\\text{ 題}', reason: '設每題答對為 $X_i \\in \\{0, 1\\}$（$E(X_i)=0.25$），用線性性質秒殺！' },
        ],
        answer: '1) 手術 A 較高（$8.4 > 7.5$ QALYs）；2) 期望答對 $5$ 題',
        verificationNote: '線性性質把複雜的多題組合拆成「單題期望值相加」，這也是後續二項分布 $E(X)=np$ 的推導核心！',
      },
    ],
    commonErrors: [
      {
        title: '把 E(X²) 誤算成 [E(X)]²，或誤以為期望值必須是可能出現的整數',
        wrongLatex: 'E(X^2) = [E(X)]^2',
        rightLatex: 'E(X^2) = \\sum x_i^2 p_i \\neq [E(X)]^2 \\quad (\\text{差值正好是變異數 } \\text{Var}(X))',
        whyWrong: '線性性質 $E(aX+b)=aE(X)+b$ 只對一次線性函數成立；平方函數會放大離散程度，導致 $E(X^2) \\ge [E(X)]^2$。',
        howToAvoid: '算 $E(g(X))$ 時，務必先把每個 $x_i$ 代入 $g(x_i)$ 再乘上 $p_i$ 加總！',
      },
    ],
    quickReview: {
      keyPoints: [
        '離散期望值：$E(X) = \\sum x_i p_i$（機率加權平均／重心），連續延伸為 $\\int x f(x)\\,dx$。',
        '線性性質：$E(aX+b)=aE(X)+b$、$E(X+Y)=E(X)+E(Y)$（不需獨立也成立！）。',
        '單次高風險或破產情境不能只看金錢 $E(X)$，須併用變異數與期望效用 $E[u(X)]$。',
      ],
      whenToUse: '評估抽獎公平性、保險純保費、醫療方案長期效益、AI 獎勵與隨機變數平均重心時。',
      trapAlert: '問「淨期望值」時一定要減去票價或成本；機率加總要先檢查是否等於 $1$！',
      decisionTreeKey: 'prob',
      examPatterns: [
        {
          examType: '題型 A：抽獎／保險期望值與公平價格',
          triggerWords: '「期望值 / 公平遊戲 / 合理票價 / 純保費」',
          quickSteps: [
            '列出所有可能收益 $x_i$ 與機率 $p_i$（確認 $\\sum p_i=1$）。',
            '算 $E(X) = \\sum x_i p_i$（即公平票價），求淨利再減成本。',
          ],
          quickSample: {
            problem: '擲公正骰子得 $10 \\times \\text{點數}$ 元，求期望獎金',
            fastSolve: '骰子點數期望 $3.5$ $\\Rightarrow E(10X) = 10 \\times 3.5$',
            answer: '$35$ 元',
          },
        },
        {
          examType: '題型 B：線性變換與多變數相加速算',
          triggerWords: '「已知 $E(X)$ 求 $E(aX+b)$」或「抽 $n$ 次的期望個數」',
          quickSteps: [
            '直接套 $E(aX+b) = aE(X)+b$。',
            '多個指示變數相加直接套 $E(\\sum X_i) = \\sum E(X_i)$（不需獨立）。',
          ],
          quickSample: {
            problem: '已知 $E(X)=12$，求 $E(3X-4)$',
            fastSolve: '$3(12) - 4 = 32$',
            answer: '$32$',
          },
        },
      ],
    },
    practice: [
      {
        id: 'prac-ev-1',
        questionType: '基本計算',
        difficulty: 'L1',
        prompt: '擲一顆公正六面骰子（點數 $1\\sim 6$ 機率皆為 $\\frac{1}{6}$），規則為獲得「$10 \\times \\text{擲出點數}$」元獎金。請問單次遊戲的期望獎金是多少元？',
        given: '公正骰子 $X \\in \\{1,2,3,4,5,6\\}$，獎金 $= 10X$',
        find: '$E(10X)$',
        numericAnswer: 35,
        tolerance: 0.01,
        answerDisplay: '$35$ 元',
        strategy: '先算公正骰子期望點數 $E(X)=3.5$，再套用線性性質 $E(10X)=10E(X)$。',
        steps: [
          { expression: 'E(X) = \\frac{1+2+3+4+5+6}{6} = 3.5', reason: '對稱分布的重心在正中間 $3.5$。' },
          { expression: 'E(10X) = 10 \\cdot E(X) = 10(3.5) = 35', reason: '利用期望值線性性質。' },
        ],
        commonMistake: '忘記乘上 $10$ 直接答 $3.5$。',
        hints: ['先算出丟一顆公正骰子的平均點數 $E(X)$。', '把點數期望值乘以 $10$ 元即可！'],
        sourceType: 'self_authored',
      },
      {
        id: 'prac-ev-2',
        questionType: '公式選擇與套用',
        difficulty: 'L1',
        prompt: '已知隨機變數 $X$ 的期望值 $E(X) = 12$，求線性變換後 $Y = 3X - 4$ 的期望值 $E(Y)$。',
        given: '$E(X) = 12$，$Y = 3X - 4$',
        find: '$E(Y)$',
        numericAnswer: 32,
        tolerance: 0.01,
        answerDisplay: '$32$',
        strategy: '直接套用期望值線性性質 $E(aX+b) = aE(X)+b$。',
        steps: [
          { expression: 'E(3X - 4) = 3E(X) - 4 = 3(12) - 4 = 32', reason: '常數倍率直接提出，常數平移直接加減。' },
        ],
        commonMistake: '誤把減 $4$ 忽略或寫成 $3(12-4)$。',
        hints: ['套用線性公式 $E(aX+b) = aE(X) + b$。', '將 $a=3, b=-4, E(X)=12$ 代入計算。'],
        sourceType: 'self_authored',
      },
      {
        id: 'prac-ev-3',
        questionType: '概念辨識',
        difficulty: 'L2',
        prompt: '歷史上「聖彼得堡悖論」與現實中「人們仍願意購買淨金錢期望值為負的保險」，共同揭示了什麼重要觀念？',
        given: '金錢期望值 vs. 風險決策',
        find: '最合理的解釋',
        options: [
          '人類在面對重大風險時看重的是「期望效用 $E[u(X)]$」與風險規避，而非單純金錢期望值',
          '大數法則在現實世界中完全不成立',
          '期望值公式 $E(X) = \\sum x_i p_i$ 只能用在擲骰子',
          '保險公司的淨期望利潤必然為負數',
        ],
        correctOptionIndex: 0,
        answerDisplay: '人類在面對重大風險時看重的是「期望效用 $E[u(X)]$」與風險規避，而非單純金錢期望值',
        strategy: '丹尼爾・白努利以邊際效用遞減（效用函數凹向下）解釋為何理性人會避開極端損失。',
        steps: [
          { expression: 'E[u(\\text{投保})] > E[u(\\text{不投保承受破產風險})]', reason: '財富的邊際效用遞減，避免毀滅性損失能顯著提升期望效用。' },
        ],
        commonMistake: '誤以為只要淨金錢期望值為負就一定是「不理性」。',
        hints: ['回憶丹尼爾・白努利在 1738 年提出的「期望效用理論」。', '花小錢避開無法承受的重大醫療或災害風險，對個人心理與生活效用有何影響？'],
        sourceType: 'self_authored',
      },
    ],
    visualization: {
      labId: 'distribution',
      title: '期望值（分布重心 μ）與離散／連續機率分布互動實驗室',
      learningGoal: '透過調整機率分布參數，親眼觀察期望值 μ 如何扮演整個機率長條圖或密度曲線的「平衡重心」。',
      parameters: [
        { name: 'n, p（二項分布）', meaning: '試驗次數與單次成功機率（期望值 μ = np）', range: '見滑桿' },
        { name: 'λ（卜瓦松／指數）', meaning: '平均發生率（控制重心位置與偏斜程度）', range: '見滑桿' },
      ],
      visualMeaning: '圖中分布的平衡重心即期望值 E(X)；參數變大時整個分布重心會同步平移，展現期望值的直覺意義。',
      explorationQuestions: [
        '在 Binomial 模式把 n 固定為 20、p 從 0.25 調到 0.5，觀察分布重心（期望值 np）如何從 5 移到 10？',
        '切換到連續分布，觀察離散長條加總 ∑ xᵢpᵢ 如何自然過渡成連續面積積分 ∫ x f(x) dx！',
      ],
      boundaryNote: '當分布高度右偏時，期望值會被右側尾端拉高而大於中位數；僅看期望值無法看出資料分散程度（需搭配變異數）。',
    },
  },
};
