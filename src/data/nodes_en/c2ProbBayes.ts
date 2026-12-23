import { KnowledgeNode } from '../../types/curriculum';
import { BAYES_PARADIGM_EN, BAYES_TRAINER_EN } from '../comparisons/bayesParadigm';

export const c2ProbBayes: KnowledgeNode = {
  id: 'C2-PROB-BAYES',
  moduleId: 'M09',
  title: "Conditional Probability, Bayes' Theorem & Bayesian Concepts",
  englishTitle: "Conditional Probability, Bayes' Theorem & Bayesian Concepts",
  courseTags: ['C2', 'HS', 'APP'],
  weeks: { C2: [8, 9] },
  priority: 'P0',
  difficulty: 'L2',
  prerequisites: ['HS-DIAG-ALGEBRA'],
  related: ['C2-RV-DISCRETE'],
  nextNodes: ['C2-RV-DISCRETE'],
  learningObjectives: [
    'Distinguish clearly between P(A|B) and P(B|A) to avoid inverse conditional, base-rate, and prosecutor\'s fallacies',
    'Master the four pillars of Bayes (Prior, Likelihood, Evidence, Posterior) along with the Odds Form and Bayes Factor',
    "Apply Bayes' Theorem to clinical PPV, sequential updating (repeated tests), and Naive Bayes classification",
    'Contrast Bayesian and Frequentist paradigms and see how Bayesian thinking powers modern AI and science',
  ],
  contentStatus: 'verified',
  sections: {
    oneLineSummary:
      "Bayes' Theorem updates our initial prior probability into a posterior probability when new evidence (such as a positive screening test) arrives.",
    problemSolved:
      'Diagnostic test manufacturers report sensitivity—the probability of testing positive given disease, $P(+|D)$—whereas a patient wants to know the probability of actually having the disease given a positive test, $P(D|+)$. Those two quantities are very different!',
    intuition:
      'Suppose only $20$ out of $1000$ people actually have a disease. Even if a test is $90\\%$ accurate, the $980$ healthy people still produce roughly $98$ false positives. Looking only at everyone who tested positive, the fraction who truly have the disease is far below $90\\%$.',
    juniorGuide: {
      analogyTitle: 'Understand Why a Positive Rapid Test Does Not Equal a Certain Diagnosis with a 1,000-Person Tree!',
      analogyStory:
        'You already know percentages and ratios! Forget complicated formulas for a moment: imagine splitting 1,000 people into "truly sick" and "healthy" groups, then counting how many in each group test positive. Finally, divide "true positives $\\div$ total positives"—and you have the answer!',
      visualType: 'prob',
      stepByStepDecode: [
        {
          symbol: '$P(+ \\mid D)$',
          plainMeaning: 'Among people known to have the disease, the proportion who test positive (sensitivity)',
        },
        {
          symbol: '$P(D \\mid +)$',
          plainMeaning: 'Among people who tested positive, the proportion who truly have the disease (positive predictive value)',
        },
      ],
    },
    mathEvolution: [
      {
        stage: 'Generation 1 (1763 Bayes & 1774 Laplace): From Forward Prediction to "Inverse Probability"',
        question: 'Predicting outcomes from known causes is straightforward—but after seeing an effect (a positive test or data), how do we infer the probability of the underlying cause?',
        breakthrough:
          'Rev. Thomas Bayes drafted the idea of inverse probability (published posthumously by Richard Price in 1763), and Pierre-Simon Laplace independently formulated the modern general theorem in 1774: "Posterior $\\propto$ Likelihood $\\times$ Prior"!',
        deepDive: {
          title: 'The Four Pillars of Bayes: Prior, Likelihood, Evidence & Posterior',
          diagramType: 'bayes-flow',
          diagramCaption: 'Bayesian updating works like rational learning: multiply old belief (Prior) by how well the hypothesis explains the data (Likelihood), normalize to get the new belief (Posterior), and feed it into the next round!',
          concepts: [
            {
              term: '1. Prior Probability $P(H)$',
              plainExplain: 'Your initial belief in hypothesis $H$ before seeing new evidence (e.g., baseline disease prevalence $1\\%$).',
            },
            {
              term: '2. Likelihood $P(E \\mid H)$',
              plainExplain: 'How probable the observed evidence $E$ is assuming $H$ is true (e.g., $95\\%$ sensitivity). Note: this is the probability of the evidence, NOT the probability of the hypothesis!',
            },
            {
              term: '3. Marginal Evidence $P(E)$ & Posterior $P(H \\mid E)$',
              plainExplain: 'The denominator $P(E)$ sums the probability of seeing $E$ across all mutually exclusive hypotheses so probabilities sum to $1$, yielding the updated posterior $P(H \\mid E)$.',
              formula: 'P(H \\mid E) = \\frac{P(E \\mid H)\\,P(H)}{P(E)} \\quad \\Longleftrightarrow \\quad \\text{Posterior} \\propto \\text{Likelihood} \\times \\text{Prior}',
            },
          ],
        },
      },
      {
        stage: 'Generation 2 (Odds Form & Sequential Updating): Measuring Evidence Strength with the Bayes Factor',
        question: 'Recomputing the full denominator $P(E)$ for every new test is tedious—how do we update seamlessly across two independent tests?',
        breakthrough:
          'Switch to the Odds Form: Posterior Odds $=$ Bayes Factor $\\times$ Prior Odds! For $k$ independent tests, simply multiply by the Bayes Factor $k$ times—because "yesterday\'s posterior is today\'s prior"!',
        deepDive: {
          title: 'Odds Form, Bayes Factor & Sequential Updating',
          diagramType: 'bayes-flow',
          diagramCaption: 'Each independent piece of evidence multiplies your current odds by its Bayes Factor $BF$!',
          concepts: [
            {
              term: '1. Bayes Factor / Positive Likelihood Ratio ($LR^+$)',
              plainExplain: 'Defined as $BF = \\frac{P(E \\mid H)}{P(E \\mid H^c)}$, measuring how many times more strongly the evidence supports $H$ over $H^c$. With $95\\%$ sensitivity and $10\\%$ false-positive rate, $LR^+ = 9.5$—one positive test multiplies disease odds by $9.5\\times$!',
              formula: '\\frac{P(H \\mid E)}{P(H^c \\mid E)} = \\frac{P(E \\mid H)}{P(E \\mid H^c)} \\times \\frac{P(H)}{P(H^c)}',
            },
            {
              term: '2. Sequential Updating',
              plainExplain: 'Feed the posterior from Test 1 directly as the prior for Test 2. Starting from $1\\%$ prevalence, two independent positive tests push odds to $\\frac{1}{99} \\times 9.5^2 \\approx 0.912$, raising probability from $1\\% \\to 8.76\\% \\to 47.7\\%$!',
            },
          ],
        },
      },
      {
        stage: 'Generation 3 (Cognitive Traps & Paradoxes): Base-Rate Neglect, Prosecutor\'s Fallacy & Monty Hall',
        question: 'Why does human intuition repeatedly stumble on conditional probability?',
        breakthrough:
          'Our brains fixate on vivid evidence (likelihood) while ignoring background frequency (the base rate), or accidentally flip $P(E \\mid H)$ into $P(H \\mid E)$!',
        deepDive: {
          title: 'Three Classic Bayesian Puzzles Cracked',
          diagramType: 'bayes-flow',
          diagramCaption: 'Whenever a probability puzzle feels counterintuitive, ask: (1) What is the prior base rate? (2) What exact condition did the new event reveal?',
          concepts: [
            {
              term: '1. Base-Rate Fallacy',
              plainExplain: 'Seeing $95\\%$ sensitivity and assuming a positive test means $95\\%$ chance of disease—forgetting that a $1\\%$ rare disease means the $99\\%$ healthy majority generates far more false positives.',
            },
            {
              term: '2. Prosecutor\'s Fallacy',
              plainExplain: 'Confusing "chance an innocent person matches DNA" $P(E \\mid \\text{Innocent}) = 10^{-6}$ with "chance a matching suspect is innocent" $P(\\text{Innocent} \\mid E)$ while ignoring population size.',
            },
            {
              term: '3. Monty Hall Problem',
              plainExplain: 'You pick Door A, and the **knowledgeable host** intentionally opens empty Door B. If the car is behind A, host opens B with probability $\\frac{1}{2}$; if behind C, host is forced to open B with probability $1$ (Bayes Factor $2:1$)! Switching to C doubles your win probability from $\\frac{1}{3}$ to $\\frac{2}{3}$!',
            },
          ],
        },
      },
      {
        stage: 'Generation 4 (WWII Enigma → Modern AI): How Bayesian Thinking Powers Today\'s Tech',
        question: 'Beyond medical screening, how big a role does Bayesian inference play in modern computing and AI?',
        breakthrough:
          'During WWII, Alan Turing used Bayesian weight-of-evidence updating (Banburismus) to dramatically speed up cracking Germany\'s Enigma cipher; today it powers spam filters, autonomous car localization, clinical decisions, and AI optimization!',
        deepDive: {
          title: 'Modern Real-World Bayesian Applications',
          diagramType: 'bayes-flow',
          diagramCaption: 'Whenever a system must continuously refine decisions under uncertainty, a Bayesian engine is usually running under the hood.',
          concepts: [
            {
              term: '1. Spam Filtering (Naive Bayes Classifier)',
              plainExplain: 'Treats words like "Free" or "Winner" as conditionally independent evidence, multiplying prior spam odds by each word\'s Bayes Factor to classify emails in milliseconds.',
            },
            {
              term: '2. Robotics & Self-Driving Localization (Kalman / Bayes Filters)',
              plainExplain: 'Predicts the car\'s next position from speed (prior), then updates with noisy GPS/LiDAR scans (likelihood) to lock onto exact coordinates.',
            },
            {
              term: '3. Bayesian Optimization in AI & Drug Discovery',
              plainExplain: 'Uses posterior uncertainty to choose the most informative next experiment or neural-network hyperparameter setting, slashing research cost.',
            },
          ],
        },
      },
    ],
    methodComparison: BAYES_PARADIGM_EN,
    strategyTrainer: BAYES_TRAINER_EN,
    definition:
      "If $P(B) > 0$, conditional probability is defined by $P(A|B) = \\frac{P(A \\cap B)}{P(B)}$. If $\\{D, D^c\\}$ partitions the sample space, Bayes' Theorem gives $P(D|+) = \\frac{P(+|D)P(D)}{P(+)}$.",
    formulas: [
      {
        name: "Law of Total Probability & Bayes' Theorem (Probability Form)",
        latex: 'P(D \\mid +) = \\frac{P(+ \\mid D)P(D)}{P(+ \\mid D)P(D) + P(+ \\mid D^c)P(D^c)}',
        variables: [
          '$P(D)$: disease prevalence (Prior probability before testing)',
          '$P(+ \\mid D)$: sensitivity (Likelihood of testing positive when diseased)',
          '$P(- \\mid D^c)$: specificity (probability of testing negative when healthy; false positive rate is $P(+ \\mid D^c) = 1 - \\text{Specificity}$)',
        ],
        conditions:
          'Denominator $P(+) > 0$; conditioning events must form a mutually exclusive, exhaustive partition ($P(D) + P(D^c) = 1$).',
        commonMisuse: 'Treating sensitivity $P(+|D)$ as if it were the positive predictive value $P(D|+)$.',
      },
      {
        name: 'Bayes Odds Form & Bayes Factor',
        latex: '\\frac{P(H \\mid E)}{P(H^c \\mid E)} = \\underbrace{\\frac{P(E \\mid H)}{P(E \\mid H^c)}}_{\\text{Bayes Factor } BF\\ (LR^+)} \\times \\frac{P(H)}{P(H^c)}',
        variables: [
          '$\\frac{P(H)}{P(H^c)}$: Prior Odds',
          '$BF = \\frac{P(E \\mid H)}{P(E \\mid H^c)}$: Bayes Factor (Positive Likelihood Ratio $LR^+$ in clinical testing)',
          '$\\frac{P(H \\mid E)}{P(H^c \\mid E)}$: Posterior Odds (convert back to probability via $p = \\frac{\\text{Odds}}{1 + \\text{Odds}}$)',
        ],
        conditions: '$P(E \\mid H^c) > 0$ and $P(H^c) > 0$; for sequential independent tests, simply multiply by each test\'s Bayes Factor!',
        commonMisuse: 'Confusing Odds ($\\frac{p}{1-p}$) with probability $p$ (e.g., odds of $1:1$ means $50\\%$, not $100\\%$).',
      },
    ],
    geometricMeaning:
      'Visualize with a probability tree or a 1,000-person contingency table: the conditional probability $P(D|+)$ restricts the denominator to the "tested positive" column and measures the share of true positives inside it.',
    solvingSteps: [
      'Define events: $D$ = diseased, $+$ = positive test, and write down the given $P(D)$, $P(+|D)$, and $P(-|D^c)$.',
      'Use complements to find $P(D^c) = 1 - P(D)$ and the false positive rate $P(+|D^c) = 1 - P(-|D^c)$.',
      'Apply the Law of Total Probability to compute the denominator $P(+) = P(+|D)P(D) + P(+|D^c)P(D^c)$.',
      'Divide the true-positive joint probability $P(+|D)P(D)$ by $P(+)$ to obtain $P(D|+)$.',
    ],
    workedExamples: [
      {
        id: 'ex-bayes-1',
        category: 'biomedical',
        title: 'Biomedical Context: Positive Predictive Value (PPV) for Rare-Disease Screening',
        problem:
          'A disease has a prevalence of $1\\%$. A rapid screening test has $95\\%$ sensitivity and $90\\%$ specificity. If a patient tests positive, what is the probability that they actually have the disease?',
        given: '$P(D) = 0.01$, $P(+|D) = 0.95$, $P(-|D^c) = 0.90$',
        find: '$P(D|+)$',
        modelAssumptions:
          'Simplified screening model: assumes the individual is randomly sampled from a population with this prevalence and no other symptoms or comorbidities alter the prior.',
        steps: [
          {
            expression: 'P(D^c) = 0.99,\\quad P(+ \\mid D^c) = 1 - 0.90 = 0.10',
            reason: 'Find the healthy rate and false positive rate.',
          },
          {
            expression: 'P(+) = (0.95)(0.01) + (0.10)(0.99) = 0.0095 + 0.099 = 0.1085',
            reason: 'Compute total positive probability by the Law of Total Probability.',
          },
          {
            expression: 'P(D \\mid +) = \\frac{0.0095}{0.1085} \\approx 0.0876\\ (8.76\\%)',
            reason: "Apply Bayes' Theorem to find the Positive Predictive Value.",
          },
        ],
        answer: 'Approximately $8.76\\%$',
        verificationNote:
          'Check with 10,000 people: $95$ true positives and $990$ false positives give $95 / (95+990) \\approx 8.76\\%$, matching our calculation.',
      },
      {
        id: 'ex-bayes-2',
        category: 'biomedical',
        title: 'Sequential Bayesian Updating & Odds Form: Two Independent Positive Tests',
        problem:
          'Continuing the previous example ($1\\%$ prevalence, $95\\%$ sensitivity, $90\\%$ specificity), suppose the patient takes a second **conditionally independent** test of the same type and tests positive again. What is their updated probability of having the disease?',
        given: 'Prior odds $= \\frac{0.01}{0.99} = \\frac{1}{99}$, positive likelihood ratio $LR^+ = \\frac{0.95}{0.10} = 9.5$',
        find: '$P(D \\mid +, +)$',
        steps: [
          {
            expression: 'LR^+ = \\frac{P(+ \\mid D)}{P(+ \\mid D^c)} = \\frac{0.95}{1 - 0.90} = 9.5',
            reason: 'Compute the Bayes Factor of one positive test (each positive test multiplies disease odds by $9.5$).',
          },
          {
            expression: '\\text{Posterior Odds} = \\frac{1}{99} \\times 9.5 \\times 9.5 = \\frac{90.25}{99} \\approx 0.9116',
            reason: 'Multiply by the Bayes Factor twice for two independent tests (equivalent to using the first posterior $8.76\\%$ as the second prior).',
          },
          {
            expression: 'P(D \\mid +, +) = \\frac{90.25}{90.25 + 99} = \\frac{90.25}{189.25} \\approx 0.4769\\ (47.7\\%)',
            reason: 'Convert posterior odds back to probability via $p = \\frac{\\text{Odds}}{1+\\text{Odds}}$.',
          },
        ],
        answer: 'Approximately $47.7\\%$',
        verificationNote:
          'Notice the power of sequential updating: one positive test yields $8.76\\%$, two independent positives jump to $47.7\\%$, and a third would reach $89.6\\%$!',
      },
      {
        id: 'ex-bayes-3',
        category: 'course_style',
        title: 'Modern AI Application: Naive Bayes Spam Filter',
        problem:
          'Suppose $20\\%$ of incoming emails are spam. The phrase "Free Prize" appears in $70\\%$ of spam emails but only $5\\%$ of normal emails. If a new email contains "Free Prize," what is the probability that it is spam?',
        given: '$P(S) = 0.20$, $P(W \\mid S) = 0.70$, $P(W \\mid S^c) = 0.05$',
        find: '$P(S \\mid W)$',
        steps: [
          {
            expression: 'P(W) = P(W \\mid S)P(S) + P(W \\mid S^c)P(S^c) = 0.70(0.20) + 0.05(0.80) = 0.14 + 0.04 = 0.18',
            reason: 'Compute the overall probability that any email contains "Free Prize."',
          },
          {
            expression: 'P(S \\mid W) = \\frac{0.14}{0.18} = \\frac{7}{9} \\approx 77.8\\%',
            reason: 'Apply Bayes\' Theorem: seeing the keyword updates spam probability from $20\\%$ up to $77.8\\%$!',
          },
        ],
        answer: '$\\frac{7}{9} \\approx 77.8\\%$',
        verificationNote:
          'Odds check: prior odds $\\frac{1}{4}$, Bayes Factor $\\frac{0.70}{0.05} = 14$, posterior odds $= 3.5$, giving probability $\\frac{3.5}{4.5} = \\frac{7}{9}$!',
      },
    ],
    symbolRules: [
      {
        symbol: '$P(A \\mid B)$',
        readAs: 'The probability of $A$ occurring given that $B$ is known to have occurred',
        grammarRule:
          'Read the vertical bar "$\\mid$" as "given." The **right** side is the known condition (the new denominator), and the **left** side is the event whose probability we want.',
        metaphor: 'Like asking: "Given that this fruit is red (right side), how likely is it to be an apple (left side)?"',
        avoidConfusion: '$P(A \\mid B)$ and $P(B \\mid A)$ reverse the conditioning direction and are almost never equal!',
      },
      {
        symbol: '$D^c$ or $\\neg D$',
        readAs: 'The complement of $D$ (meaning "not $D$ / disease-free")',
        grammarRule: 'A superscript $c$ (Complement) or leading $\\neg$ denotes the opposite event.',
        metaphor: 'Either/or: diseased is $D$, healthy is $D^c$, and their probabilities always sum to $100\\%$.',
        avoidConfusion: 'Remember that $P(D^c) = 1 - P(D)$.',
      },
    ],
    visualSteps: [
      {
        stepTitle: 'Split 1,000 People into "Diseased vs. Healthy"',
        metaphor:
          'Turn abstract percentages into 1,000 real people so you can count each branch with simple multiplication!',
        appliedExample: 'At $1\\%$ prevalence $\\Rightarrow$ 1,000 people split into $10$ sick and $990$ healthy.',
        diagramType: 'split',
        formulaHint: '$P(D)=0.01,\\ P(D^c)=0.99$',
      },
      {
        stepTitle: 'Count "True Positives" and "False Positives"',
        metaphor:
          'Send both the sick group and the healthy group through the screening test and count how many light up red (positive).',
        appliedExample:
          'Among the sick, $9.5$ test positive (true positives); among the healthy, $10\\%$—that is $99$ people—also test positive (false positives)!',
        diagramType: 'calculate',
        formulaHint: '$P(+)=P(+\\mid D)P(D)+P(+\\mid D^c)P(D^c)$',
      },
      {
        stepTitle: 'Use All Positive Tests as the New Denominator',
        metaphor:
          'Since you already tested positive, your universe shrinks to just those who lit up red; find the fraction of true positives among them!',
        appliedExample: '$9.5 \\div (9.5 + 99) \\approx 8.76\\%$ (this is the Positive Predictive Value, PPV).',
        diagramType: 'verify',
        formulaHint: '$P(D\\mid +) = \\frac{TP}{TP + FP}$',
      },
    ],
    commonErrors: [
      {
        title: 'Confusing P(A|B) with P(B|A)',
        wrongLatex: 'P(D \\mid +) = P(+ \\mid D) = 95\\%',
        rightLatex: 'P(D \\mid +) = \\frac{P(+ \\mid D)P(D)}{P(+)}',
        whyWrong:
          'Ignores that when baseline prevalence $P(D)$ is very low, the large healthy population produces many false positives.',
        howToAvoid:
          'Always put the known condition to the right of the vertical bar and sketch a $2\\times 2$ table or tree diagram.',
      },
    ],
    quickReview: {
      keyPoints: [
        "$P(A|B) \\neq P(B|A)$; convert between them using Bayes' Theorem.",
        'The denominator $P(+)$ is always the sum of two paths: True Positives + False Positives.',
        'False positive rate $= 1 - \\text{Specificity}$.',
      ],
      whenToUse:
        'When a problem gives "cause-to-effect" probabilities and asks for the reverse probability of a cause given an observed outcome.',
      trapAlert:
        'Check carefully whether a problem gives specificity $P(-|D^c)$ or false positive rate $P(+|D^c)$ so you do not substitute the complement by mistake.',
      decisionTreeKey: 'prob',
      examPatterns: [
        {
          examType: 'Pattern A: Clinical Screening Positive Predictive Value (PPV)',
          triggerWords: 'Given "prevalence, sensitivity, specificity," asked for "probability of disease given a positive test"',
          quickSteps: [
            'Compute true positive share $TP = \\text{Prevalence} \\times \\text{Sensitivity}$.',
            'Compute false positive share $FP = (1 - \\text{Prevalence}) \\times (1 - \\text{Specificity})$.',
            'Divide directly: $P(D\\mid +) = \\frac{TP}{TP + FP}$.',
          ],
          quickSample: {
            problem: 'Prevalence $5\\%$, sensitivity $80\\%$, specificity $90\\%$; find $P(D\\mid +)$',
            fastSolve: '$TP = 0.05\\times 0.8 = 0.04$, $FP = 0.95\\times 0.1 = 0.095$ $\\Rightarrow \\frac{0.04}{0.135}$',
            answer: 'Approx. $29.6\\%$',
          },
        },
      ],
    },
    practice: [
      {
        id: 'prac-bayes-1',
        questionType: '模型建立與參數解釋',
        difficulty: 'L2',
        prompt: 'A genetic test has a specificity of $96\\%$. Which of the following probabilities equals $0.96$?',
        given: 'Specificity $= 96\\%$',
        find: 'Corresponding conditional probability expression',
        options: ['$P(D \\mid -)$', '$P(- \\mid D^c)$', '$P(+ \\mid D)$', '$P(+ \\mid D^c)$'],
        correctOptionIndex: 1,
        answerDisplay: '$P(- \\mid D^c)$',
        strategy: 'Specificity is the proportion of healthy individuals who correctly test negative.',
        steps: [
          {
            expression: '\\text{Specificity} = P(\\text{Negative} \\mid \\text{Healthy}) = P(- \\mid D^c)',
            reason: 'Healthy status ($D^c$) is the given condition; negative ($-$) is the test result.',
          },
        ],
        commonMistake: 'Choosing $P(D|-)$ (related to negative predictive value) or $P(+|D)$ (sensitivity).',
        hints: [
          'Does specificity measure test performance on "healthy" people or "sick" people?',
          'What test result is correct for a healthy person?',
        ],
        sourceType: 'self_authored',
      },
      {
        id: 'prac-bayes-2',
        questionType: '多步驟綜合題',
        difficulty: 'L3',
        prompt:
          'Suppose a disease has a regional prevalence of $10\\%$, test sensitivity is $80\\%$, and test specificity is $90\\%$. Find the Positive Predictive Value $P(D|+)$ as a percentage (round to one decimal place).',
        given: '$P(D)=0.1$, $P(+|D)=0.8$, $P(-|D^c)=0.9$',
        find: '$P(D|+)$',
        numericAnswer: 47.06,
        tolerance: 0.2,
        answerDisplay: 'Approx. $47.1\\%$',
        strategy: "Find $P(+|D^c)=0.1$ and the total positive rate $P(+)$, then apply Bayes' Theorem.",
        steps: [
          { expression: 'P(+ \\mid D^c) = 1 - 0.9 = 0.1', reason: 'Compute the false positive rate.' },
          {
            expression: 'P(+) = 0.8(0.1) + 0.1(0.9) = 0.08 + 0.09 = 0.17',
            reason: 'Apply the Law of Total Probability.',
          },
          {
            expression: 'P(D \\mid +) = \\frac{0.08}{0.17} \\approx 0.4706\\ (47.1\\%)',
            reason: 'Compute the Positive Predictive Value.',
          },
        ],
        commonMistake: 'Forgetting to multiply by $P(D^c) = 0.9$ in the denominator.',
        hints: [
          'First compute the true positive proportion $0.8 \\times 0.1$ and the false positive proportion $0.1 \\times 0.9$.',
          'Divide the true positive proportion by (true positive + false positive).',
        ],
        sourceType: 'self_authored',
      },
      {
        id: 'prac-bayes-3',
        questionType: '概念辨識',
        difficulty: 'L2',
        prompt:
          'Given a prior disease probability $P(D) = 10\\%$ (prior odds $1:9$) and a test with Bayes Factor $LR^+ = \\frac{P(+\\mid D)}{P(+\\mid D^c)} = 9$, use the Bayes Odds Form to find $P(D \\mid +)$ as a percentage.',
        given: 'Prior odds $= \\frac{1}{9}$, $LR^+ = 9$',
        find: '$P(D \\mid +)$ (in %)',
        numericAnswer: 50,
        tolerance: 0.1,
        answerDisplay: '$50\\%$',
        strategy: 'Compute posterior odds $= LR^+ \\times \\text{prior odds}$, then convert using $p = \\frac{\\text{Odds}}{1+\\text{Odds}}$.',
        steps: [
          {
            expression: '\\text{Posterior Odds} = 9 \\times \\frac{1}{9} = 1\\ (1:1)',
            reason: 'Apply the Bayes Odds Form.',
          },
          {
            expression: 'P(D \\mid +) = \\frac{1}{1 + 1} = 0.5 = 50\\%',
            reason: 'Odds of $1:1$ correspond to a $50\\%$ probability.',
          },
        ],
        commonMistake: 'Mistaking posterior odds $= 1$ for a $100\\%$ probability!',
        hints: [
          'Posterior odds $= \\text{Bayes Factor} \\times \\text{Prior Odds} = 9 \\times \\frac{1}{9}$.',
          'Convert odds $1:1$ back to probability via $\\frac{\\text{Odds}}{1 + \\text{Odds}}$.',
        ],
        sourceType: 'self_authored',
      },
    ],
    visualization: {
      labId: 'bayes-diagnostic',
      title: 'Clinical Screening Bayesian Updating Interactive Lab',
      learningGoal:
        'Use a 1,000-person breakdown table to see intuitively how prevalence, sensitivity, and specificity together determine Positive Predictive Value (PPV).',
      parameters: [
        { name: 'Prevalence P(D)', meaning: 'Proportion of tested population with the disease', range: '0.5% ~ 50%' },
        { name: 'Sensitivity P(+|D)', meaning: 'Probability that a sick person tests positive', range: '50% ~ 99.5%' },
        { name: 'Specificity P(-|¬D)', meaning: 'Probability that a healthy person tests negative', range: '50% ~ 99.5%' },
      ],
      visualMeaning:
        'The green cell represents True Positives (TP), and the red cell represents False Positives (FP); PPV is the green share of all positives.',
      explorationQuestions: [
        'With sensitivity fixed at 95% and specificity at 90%, how dramatically does PPV change when prevalence increases from 2% to 20%?',
        'When prevalence is only 1%, is improving sensitivity or improving specificity more effective at raising PPV?',
      ],
      boundaryNote:
        'When both sensitivity and specificity are 100%, false positives drop to 0 and PPV = 100%; in clinical practice, pre-screening by symptoms can substantially change the effective prevalence.',
    },
  },
};
