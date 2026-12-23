import { KnowledgeNode } from '../../types/curriculum';
import {
  EXPECTED_VALUE_CROSS_FIELD_EN,
  EXPECTED_VALUE_TRAINER_EN,
} from '../comparisons/expectedValueCrossField';

export const hsExpectedValue: KnowledgeNode = {
  id: 'HS-EXPECTED-VALUE',
  moduleId: 'M01',
  title: 'Expected Value: Foundations, Evolution & Cross-Field Applications',
  englishTitle: 'Expected Value: Foundations, Evolution & Cross-Field Applications',
  courseTags: ['HS', 'BRIDGE', 'C2', 'APP'],
  weeks: { C2: [10] },
  priority: 'P0',
  difficulty: 'L1',
  prerequisites: ['HS-DIAG-ALGEBRA'],
  related: ['C2-PROB-BAYES', 'C2-RV-DISCRETE', 'C2-RV-CONTINUOUS'],
  nextNodes: ['C2-RV-DISCRETE', 'C2-RV-CONTINUOUS'],
  learningObjectives: [
    'Master high-school discrete expected value E(X) = ∑ x_i p_i (probability-weighted center of mass) and fair-game analysis',
    'Fluently apply linearity of expectation E(aX+b) = aE(X)+b and E(X+Y) = E(X)+E(Y) (even without independence!)',
    'Trace the historical evolution from the 1654 Problem of Points, Law of Large Numbers, and St. Petersburg Paradox (Expected Utility) to continuous integrals ∫xf(x)dx',
    'Recognize how expected value powers actuarial insurance, financial engineering, clinical decisions, quantum physics, and modern AI reinforcement learning',
  ],
  contentStatus: 'verified',
  sections: {
    oneLineSummary:
      'Expected value $E(X) = \\sum x_i p_i$ is the probability-weighted "long-run center of mass"—the cornerstone of high-school probability and the direct bridge to calculus continuous expectations, financial pricing, and modern AI!',
    problemSolved:
      'Facing an uncertain future (is a lottery fair? how should an insurer price a policy? which medical treatment gives higher long-term benefit?), we need one objective yardstick for "the average outcome if repeated many times"—expected value is that exact compass.',
    intuition:
      'Imagine placing each possible outcome $x_i$ on a number line with weight equal to its probability $p_i$. Expected value $E(X)$ is the exact **balance point (center of mass)** where the number line balances! For a fair die ($1\\sim 6$, each $\\frac{1}{6}$), the balance point sits right at $3.5$—even though you never roll $3.5$, the average of 10,000 rolls hugs $3.5$.',
    juniorGuide: {
      analogyTitle: 'Just Like a Weighted Grade Average: Value × Probability, Then Add Everything Up!',
      analogyStory:
        'When you compute a weighted GPA, you multiply each course score by its credit share and sum them up. High-school Expected Value works the exact same way: multiply each possible prize or outcome $x_i$ by its probability $p_i$, then sum all terms!',
      visualType: 'prob',
      stepByStepDecode: [
        { symbol: '$E(X)$ or $\\mu$', plainMeaning: 'Expected value of random variable $X$ (theoretical long-run average)' },
        { symbol: '$\\sum x_i p_i$', plainMeaning: 'Multiply each outcome $x_i$ by its probability $p_i$ and sum over all possibilities' },
      ],
    },
    symbolRules: [
      {
        symbol: '$E(X) = \\sum_{i=1}^n x_i p_i$',
        readAs: 'The expected value of $X$ equals the sum of each outcome times its probability',
        grammarRule: 'Probabilities across all mutually exclusive outcomes must sum to $1$ ($\\sum p_i = 1$); for net expected profit, remember to subtract the ticket cost!',
        metaphor: 'Finding the exact fulcrum that balances weighted marbles placed along a ruler.',
        avoidConfusion: 'Expected value does not have to be a value that can actually occur (like $3.5$ on a die); never forget the "$0$ prize" case when checking $\\sum p_i = 1$!',
      },
      {
        symbol: '$E(aX + b) = aE(X) + b$',
        readAs: 'The expected value of a linear transformation equals the same transformation of the expected value',
        grammarRule: 'Scaling every outcome by $a$ and shifting by $b$ scales and shifts the center of mass by the exact same rule.',
        metaphor: 'If every student\'s score is multiplied by $1.1$ and boosted by $5$ points, the class average transforms the exact same way!',
        avoidConfusion: 'Caution: $E(X^2) \\neq [E(X)]^2$! Linearity applies only to first-degree $aX+b$, never nonlinear squares.',
      },
    ],
    visualSteps: [
      {
        stepTitle: 'List All Mutually Exclusive Outcomes $x_i$ and Probabilities $p_i$',
        metaphor: 'Lay out every prize tier—including the "$0$ no-win" tier—in a clean two-row table.',
        appliedExample: 'Grand prize $1000$ ($1\\%$), second prize $200$ ($10\\%$), no win $0$ ($89\\%$).',
        diagramType: 'observe',
        formulaHint: 'Verify $\\sum p_i = 0.01 + 0.10 + 0.89 = 1$',
      },
      {
        stepTitle: 'Multiply $x_i p_i$ Term by Term and Sum',
        metaphor: 'Compute each prize\'s "value $\\times$ probability weight" and sum to get gross expected payout.',
        appliedExample: '$E(X) = 1000(0.01) + 200(0.10) + 0(0.89) = 10 + 20 = 30$.',
        diagramType: 'calculate',
        formulaHint: '$E(X) = \\sum x_i p_i$',
      },
      {
        stepTitle: 'Subtract Cost for Net Profit & Fairness Check',
        metaphor: 'Paying $50$ for an average return of $30$ means losing $20$ per ticket in the long run.',
        appliedExample: 'Net EV $= 30 - 50 = -20$ (fair ticket price is $30$).',
        diagramType: 'verify',
        formulaHint: '$E(X - c) = E(X) - c$',
      },
    ],
    mathEvolution: [
      {
        stage: 'Generation 1 (1654 Pascal & Fermat → 1657 Huygens): Birth of Expectation from the Problem of Points',
        question: 'Two gamblers play to 3 wins for a shared pot, but the game is interrupted at $2:1$—how should they split the stakes fairly?',
        breakthrough:
          'In 1654, Blaise Pascal and Pierre de Fermat solved this via correspondence, founding probability theory; in 1657, Christiaan Huygens published the first probability treatise (*De ratiociniis in ludo aleae*), formalizing "Expectation" as the fair probability-weighted value of a random game!',
      },
      {
        stage: 'Generation 2 (1713 Law of Large Numbers & 1738 St. Petersburg Paradox): From Gambling to Actuarial Science & Economics',
        question: '(1) Why does theoretical expectation match real-world averages? (2) If a coin-flip game has infinite expected payout, why won\'t anyone pay $1,000,000 to play?',
        breakthrough:
          'Jacob Bernoulli (1713) proved the Law of Large Numbers—sample averages converge to $E(X)$, empowering modern insurance! Daniel Bernoulli (1738) solved the St. Petersburg Paradox with **Expected Utility Theory**: humans maximize expected satisfaction $E[u(X)]$ (concave utility) rather than raw dollars—launching modern economics!',
      },
      {
        stage: 'Generation 3 (19th–20th Century Calculus & Measure Theory): From Discrete $\\sum$ to Continuous $\\int x f(x)\\,dx$ & Conditional Expectation',
        question: 'How do we compute expected value when outcomes are continuous time, height, or stock prices instead of discrete die faces?',
        breakthrough:
          'Via Riemann integration (and later Lebesgue measure theory), $\\sum x_i p_i$ generalizes seamlessly to $E(X) = \\int_{-\\infty}^{\\infty} x f(x)\\,dx$, alongside Conditional Expectation $E[X \\mid Y]$ and Martingales—the bedrock of Calculus II continuous distributions and stochastic finance!',
      },
      {
        stage: 'Generation 4 (Mid-20th Century–Present): Powering Finance, Quantum Physics & Modern AI',
        question: 'Where does expected value live in modern science and technology?',
        breakthrough:
          'Everywhere! Risk-neutral option pricing in finance ($e^{-rT}E^Q[\\max(S_T-K,0)]$), quantum-mechanical observables $\\langle \\psi \\mid \\hat{A} \\mid \\psi \\rangle$, gas temperature in statistical mechanics, clinical QALY decisions, and modern AI Reinforcement Learning (AlphaGo, ChatGPT RLHF) maximizing $E[\\sum \\gamma^t r_t]$!',
      },
    ],
    methodComparison: EXPECTED_VALUE_CROSS_FIELD_EN,
    strategyTrainer: EXPECTED_VALUE_TRAINER_EN,
    definition:
      'For a discrete random variable $X$ taking values $x_1, \\dots, x_n$ with probabilities $p_1, \\dots, p_n$ ($p_i \\ge 0, \\sum p_i = 1$), the **Expected Value** is $E(X) = \\sum_{i=1}^n x_i p_i$. For a continuous random variable (Calculus II), it generalizes to $E(X) = \\int_{-\\infty}^{\\infty} x f(x)\\,dx$.',
    formulas: [
      {
        name: 'Discrete & Continuous Expected Value (Bridge to Calculus II)',
        latex: 'E(X) = \\sum_{i=1}^n x_i p_i \\qquad \\xrightarrow{\\text{continuous}} \\qquad E(X) = \\int_{-\\infty}^{\\infty} x f(x)\\,dx',
        variables: [
          '$x_i$: the $i$-th possible outcome value',
          '$p_i = P(X = x_i)$: probability of $x_i$ (with $\\sum p_i = 1$)',
          '$f(x)$: probability density function (pdf) for continuous variables',
        ],
        conditions: 'Probabilities must sum to $1$; infinite sums or improper integrals must converge absolutely.',
        commonMisuse: 'Forgetting to verify $\\sum p_i = 1$ (including $0$-payout outcomes), or subtracting ticket cost twice.',
      },
      {
        name: 'Linearity of Expectation (Ultimate Shortcut!)',
        latex: 'E(aX + b) = aE(X) + b, \\qquad E(X + Y) = E(X) + E(Y)',
        variables: [
          '$a, b$: arbitrary constants (scaling and shift)',
          '$X, Y$: any two random variables (**independence NOT required!**)',
        ],
        conditions: 'Always holds whenever $E(X)$ and $E(Y)$ exist—even when $X$ and $Y$ are dependent (like drawing cards without replacement)!',
        commonMisuse: 'Thinking dependence stops you from adding expectations, or wrongly assuming $E(XY) = E(X)E(Y)$ without independence.',
      },
    ],
    geometricMeaning:
      'On a probability bar chart or density curve, $E(X)$ is the horizontal **center of mass**. Symmetric distributions (fair die, Normal curve) have $E(X)$ right on the axis of symmetry; right-skewed distributions (like income) have $E(X)$ pulled to the right above the median.',
    solvingSteps: [
      'Define the random variable $X$ clearly (gross payout vs. net profit).',
      'List all possible values $x_i$ and probabilities $p_i$, verifying $\\sum p_i = 1$.',
      'Compute $E(X) = \\sum x_i p_i$, then subtract cost $c$ if net profit is requested.',
      'For sums of many random variables (e.g., guessing on 20 questions or drawing 5 cards without replacement), use linearity $E(\\sum X_i) = \\sum E(X_i)$ directly!',
    ],
    workedExamples: [
      {
        id: 'ex-ev-1',
        category: 'basic',
        title: 'Basic Example: Lottery Expected Payout & Fair Ticket Price',
        problem: 'A raffle ticket costs $50$. Prizes are $1,000$ ($1\\%$), $200$ ($10\\%$), and $0$ ($89\\%$). Find the expected payout, net expected profit, and fair ticket price.',
        given: 'Payouts & probabilities: $(1000, 0.01)$, $(200, 0.10)$, $(0, 0.89)$; ticket price $50$',
        find: '$E(X)$, $E(X-50)$, and fair price',
        steps: [
          { expression: '0.01 + 0.10 + 0.89 = 1', reason: 'Verify all mutually exclusive probabilities sum to $1$.' },
          { expression: 'E(X) = 1000(0.01) + 200(0.10) + 0(0.89) = 10 + 20 = 30', reason: 'Compute expected gross payout.' },
          { expression: 'E(X - 50) = 30 - 50 = -20', reason: 'Subtract ticket cost; fair ticket price is $30$.' },
        ],
        answer: 'Expected payout $30$, net EV $-20$, fair price $30$',
        verificationNote: 'Across $100$ tickets: $5,000$ collected, $3,000$ paid out—an average return of $30$ per ticket!',
      },
      {
        id: 'ex-ev-2',
        category: 'course_style',
        title: 'Actuarial Application: Pricing an Annual Accident Insurance Policy',
        problem: 'An annual policy pays $100,000$ for a minor claim ($2\\%$ chance), $500,000$ for a major claim ($0.2\\%$ chance), and $0$ otherwise ($97.8\\%$). If the premium is $3,600$, find the insurer\'s expected payout and expected profit per policy.',
        given: 'Claims: $(100000, 0.02)$, $(500000, 0.002)$, $(0, 0.978)$; premium $3600$',
        find: 'Expected payout and expected profit per policy',
        steps: [
          { expression: 'E(\\text{Payout}) = 100000(0.02) + 500000(0.002) = 2000 + 1000 = 3000', reason: 'Compute the pure actuarial premium.' },
          { expression: 'E(\\text{Profit}) = 3600 - 3000 = 600', reason: 'Premium minus expected payout gives expected profit per policy.' },
        ],
        answer: 'Expected payout $3,000$; expected profit $600$ per policy',
        verificationNote: 'Even though the buyer\'s monetary EV is $-600$, transferring catastrophic $500,000$ tail risk increases the buyer\'s Expected Utility!',
      },
      {
        id: 'ex-ev-3',
        category: 'biomedical',
        title: 'Clinical Decision Analysis (QALYs) & Linearity Shortcut',
        problem: '1) Surgery A gives $10$ QALYs with $80\\%$ probability and $2$ QALYs with $20\\%$ probability; Medication B reliably gives $7.5$ QALYs. Which has higher expected QALYs? 2) If you randomly guess on $20$ four-choice questions, what is the expected number of correct answers?',
        given: '1) $A$: $(10, 0.8), (2, 0.2)$ vs. $B$: $7.5$; 2) $20$ questions, $p=0.25$ each',
        find: 'Compare $E(A)$ vs. $E(B)$; expected correct guesses',
        modelAssumptions: 'Simplified clinical model assuming risk-neutral QALY weighting across both arms.',
        steps: [
          { expression: 'E(A) = 10(0.8) + 2(0.2) = 8.4\\text{ QALYs} > E(B) = 7.5\\text{ QALYs}', reason: 'Surgery A yields higher expected QALYs (though clinicians also weigh the $20\\%$ downside risk).' },
          { expression: 'E(X) = \\sum_{i=1}^{20} E(X_i) = 20 \\times 0.25 = 5', reason: 'Apply linearity of expectation across $20$ indicator variables.' },
        ],
        answer: '1) Surgery A ($8.4 > 7.5$ QALYs); 2) $5$ correct answers',
        verificationNote: 'Linearity of expectation is also the exact foundation behind the Binomial mean $E(X)=np$!',
      },
    ],
    commonErrors: [
      {
        title: 'Confusing E(X²) with [E(X)]²',
        wrongLatex: 'E(X^2) = [E(X)]^2',
        rightLatex: 'E(X^2) = \\sum x_i^2 p_i \\neq [E(X)]^2 \\quad (\\text{difference equals } \\text{Var}(X))',
        whyWrong: 'Linearity $E(aX+b)=aE(X)+b$ holds only for linear functions; squaring amplifies spread so $E(X^2) \\ge [E(X)]^2$.',
        howToAvoid: 'To compute $E(g(X))$, apply $g$ to each $x_i$ first, then weight by $p_i$ and sum!',
      },
    ],
    quickReview: {
      keyPoints: [
        'Discrete EV: $E(X) = \\sum x_i p_i$ (center of mass); continuous bridge: $\\int x f(x)\\,dx$.',
        'Linearity: $E(aX+b)=aE(X)+b$ and $E(X+Y)=E(X)+E(Y)$ (no independence needed!).',
        'For ruin/tail-risk decisions, evaluate Expected Utility $E[u(X)]$ and Variance alongside $E(X)$.',
      ],
      whenToUse: 'Fair-game checks, insurance pricing, medical decision trees, AI rewards, and center-of-mass averages.',
      trapAlert: 'Always subtract ticket cost for net EV, and check $\\sum p_i = 1$ first!',
      decisionTreeKey: 'prob',
      examPatterns: [
        {
          examType: 'Pattern A: Lottery / Insurance EV & Fair Price',
          triggerWords: '"Expected value / fair game / fair price / pure premium"',
          quickSteps: [
            'List all outcomes $x_i$ and probabilities $p_i$ (verify $\\sum p_i=1$).',
            'Compute $E(X) = \\sum x_i p_i$ (the fair price); subtract cost for net EV.',
          ],
          quickSample: {
            problem: 'Roll a fair die and win $10 \\times \\text{face value}$; find expected payout',
            fastSolve: 'Die mean $3.5$ $\\Rightarrow E(10X) = 10 \\times 3.5$',
            answer: '$35$',
          },
        },
        {
          examType: 'Pattern B: Linearity of Expectation Shortcut',
          triggerWords: '"Given $E(X)$, find $E(aX+b)$" or "expected count across $n$ trials"',
          quickSteps: [
            'Apply $E(aX+b) = aE(X)+b$ directly.',
            'Sum indicator expectations $E(\\sum X_i) = \\sum E(X_i)$ (even if dependent).',
          ],
          quickSample: {
            problem: 'Given $E(X)=12$, find $E(3X-4)$',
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
        prompt: 'Roll a fair six-sided die ($1\\sim 6$ equally likely) and win $10 \\times \\text{face value}$ dollars. What is the expected payout per roll?',
        given: 'Fair die $X \\in \\{1,2,3,4,5,6\\}$, payout $= 10X$',
        find: '$E(10X)$',
        numericAnswer: 35,
        tolerance: 0.01,
        answerDisplay: '$35$',
        strategy: 'Compute $E(X)=3.5$ for a fair die, then apply $E(10X)=10E(X)$.',
        steps: [
          { expression: 'E(X) = \\frac{1+2+3+4+5+6}{6} = 3.5', reason: 'Center of mass of a symmetric die.' },
          { expression: 'E(10X) = 10(3.5) = 35', reason: 'Apply linearity of expectation.' },
        ],
        commonMistake: 'Forgetting to multiply by $10$ and answering $3.5$.',
        hints: ['First compute the average roll $E(X)$ of a fair 6-sided die.', 'Multiply $E(X)$ by $10$!'],
        sourceType: 'self_authored',
      },
      {
        id: 'prac-ev-2',
        questionType: '公式選擇與套用',
        difficulty: 'L1',
        prompt: 'Given $E(X) = 12$, find $E(3X - 4)$.',
        given: '$E(X) = 12$',
        find: '$E(3X - 4)$',
        numericAnswer: 32,
        tolerance: 0.01,
        answerDisplay: '$32$',
        strategy: 'Apply $E(aX+b) = aE(X)+b$.',
        steps: [
          { expression: 'E(3X - 4) = 3(12) - 4 = 32', reason: 'Scale by $3$ and subtract $4$.' },
        ],
        commonMistake: 'Writing $3(12-4)=24$ instead of $3(12)-4$.',
        hints: ['Use $E(aX+b) = aE(X)+b$.', 'Substitute $a=3, b=-4, E(X)=12$.'],
        sourceType: 'self_authored',
      },
      {
        id: 'prac-ev-3',
        questionType: '概念辨識',
        difficulty: 'L2',
        prompt: 'What key insight is shared by both the St. Petersburg Paradox and the real-world practice of buying insurance despite negative net monetary EV?',
        given: 'Monetary EV vs. real-world risk decisions',
        find: 'Best explanation',
        options: [
          'Under major risk, rational agents care about Expected Utility $E[u(X)]$ and risk aversion, not raw monetary EV alone',
          'The Law of Large Numbers fails in real life',
          'The formula $E(X) = \\sum x_i p_i$ only works for dice',
          'Insurance companies always have negative expected profit',
        ],
        correctOptionIndex: 0,
        answerDisplay: 'Under major risk, rational agents care about Expected Utility $E[u(X)]$ and risk aversion, not raw monetary EV alone',
        strategy: 'Daniel Bernoulli introduced concave utility (diminishing marginal utility of wealth) to explain risk aversion.',
        steps: [
          { expression: 'E[u(\\text{Insured})] > E[u(\\text{Uninsured Catastrophic Risk})]', reason: 'Avoiding catastrophic loss raises expected utility.' },
        ],
        commonMistake: 'Assuming negative monetary EV automatically makes insurance irrational.',
        hints: ['Recall Daniel Bernoulli\'s 1738 Expected Utility Theory.', 'Paying a small known fee to eliminate catastrophic loss protects life utility.'],
        sourceType: 'self_authored',
      },
    ],
    visualization: {
      labId: 'distribution',
      title: 'Expected Value (Center of Mass μ) & Probability Distribution Lab',
      learningGoal: 'Adjust distribution parameters to see how the expected value μ acts as the exact balance point of both discrete bar charts and continuous curves.',
      parameters: [
        { name: 'n, p (Binomial)', meaning: 'Trials and success probability (expected value μ = np)', range: 'See sliders' },
        { name: 'λ (Poisson / Exp)', meaning: 'Average rate controlling center of mass and skewness', range: 'See sliders' },
      ],
      visualMeaning: 'The horizontal balance point of the plotted distribution is E(X); watch how shifting parameters translates the center of mass.',
      explorationQuestions: [
        'In Binomial mode with n = 20, move p from 0.25 to 0.5 and watch the expected value np shift from 5 to 10.',
        'Switch to a continuous distribution and see how discrete ∑ xᵢpᵢ naturally transitions into ∫ x f(x) dx!',
      ],
      boundaryNote: 'For heavily right-skewed distributions, extreme right-tail values pull E(X) above the median; pair E(X) with variance to understand spread.',
    },
  },
};
