import { describe, it, expect } from 'vitest';
import { VERIFIED_NODES } from '../src/data';
describe('全站已上線教材模塊數學正確性與符號格式驗算', () => {
it('所有 27 個已上線模塊應通過結構、國中圖文導引、沿革脈絡與變數符號格式檢查', () => {
expect(VERIFIED_NODES).toHaveLength(27);
for (const node of VERIFIED_NODES) {
expect(node.contentStatus).toBe('verified');
expect(node.sections.juniorGuide).toBeDefined();
expect(node.sections.juniorGuide!.stepByStepDecode.length).toBeGreaterThanOrEqual(2);
expect(node.sections.mathEvolution).toBeDefined();
expect(node.sections.mathEvolution!.length).toBeGreaterThanOrEqual(1);
expect(node.sections.formulas.length).toBeGreaterThan(0);
for (const f of node.sections.formulas) {
for (const v of f.variables) {
expect(v).toContain('$');
}
}
expect(node.sections.workedExamples.length).toBeGreaterThan(0);
expect(node.sections.practice.length).toBeGreaterThanOrEqual(2);
for (const q of node.sections.practice) {
expect(q.hints.length).toBeGreaterThanOrEqual(2);
expect(['self_authored', 'lecture_adapted']).toContain(q.sourceType);
}
}
});
it('HS-TRIG-UNIT-CIRCLE: 驗證單位圓恆等式、畢氏三兄弟、降次公式與三角代換', () => {
const angles = [0.2, Math.PI / 6, Math.PI / 4, (5 * Math.PI) / 6, -Math.PI / 3];
for (const theta of angles) {
expect(Math.sin(theta) ** 2 + Math.cos(theta) ** 2).toBeCloseTo(1, 10);
expect(1 + Math.tan(theta) ** 2).toBeCloseTo(1 / Math.cos(theta) ** 2, 10);
expect(Math.cos(theta) ** 2).toBeCloseTo((1 + Math.cos(2 * theta)) / 2, 10);
expect(Math.sin(theta) ** 2).toBeCloseTo((1 - Math.cos(2 * theta)) / 2, 10);
}
expect(Math.sin((5 * Math.PI) / 6)).toBeCloseTo(0.5, 10);
expect(1 / Math.cos(-Math.PI / 3)).toBeCloseTo(2, 10);
expect(Math.sqrt(1 + (3 / 4) ** 2)).toBeCloseTo(1.25, 10);
expect(Math.asin(-0.5)).toBeCloseTo(-Math.PI / 6, 10);
const tSub = 0.5;
const xSub = 3 * Math.sin(tSub);
expect(Math.sqrt(9 - xSub * xSub)).toBeCloseTo(3 * Math.cos(tSub), 10);
});
it('HS-EXP-LOG: 驗證藥物半衰期 C0 * e^(-0.2t) = 0.5 C0', () => {
const tHalf = Math.log(2) / 0.2;
expect(tHalf).toBeCloseTo(3.4657, 3);
expect(Math.exp(-0.2 * tHalf)).toBeCloseTo(0.5, 10);
});
it('HS-SET-THEORY: 驗證排容原理、笛摩根定律、冪集合與笛卡兒積計算', () => {
expect(65 + 50 - 25).toBe(90);
expect(100 - 90).toBe(10);
expect(40 + 30 - 12).toBe(58);
expect(2 ** 3).toBe(8);
expect(2 ** 4).toBe(16);
expect(2 * 3).toBe(6);
expect(1 - (0.4 + 0.25 - 0.1)).toBeCloseTo(0.45, 10);
const symDiff = [1, 2, 3, 4].filter((x) => ![3, 4, 5, 6, 7].includes(x)).concat([3, 4, 5, 6, 7].filter((x) => ![1, 2, 3, 4].includes(x)));
expect(symDiff).toHaveLength(5);
});
it('HS-EXPECTED-VALUE: 驗證彩券期望值、保險精算、QALY 決策與線性性質', () => {
expect(1000 * 0.01 + 200 * 0.1 + 0 * 0.89).toBeCloseTo(30, 10);
expect(100000 * 0.02 + 500000 * 0.002).toBeCloseTo(3000, 10);
expect(10 * 0.8 + 2 * 0.2).toBeCloseTo(8.4, 10);
expect(10 * ((1 + 2 + 3 + 4 + 5 + 6) / 6)).toBeCloseTo(35, 10);
expect(3 * 12 - 4).toBe(32);
});
it('C1-COBWEB-EQUILIBRIA: 驗證離散藥物平衡點與遞迴定點', () => {
const mStar = 120 / (1 - 0.4);
expect(mStar).toBeCloseTo(200, 10);
expect(0.4 * mStar + 120).toBeCloseTo(mStar, 10);
});
it('C1-LIMIT-DERIVATIVE-INTUITION & C1-LIMIT-SQUEEZE: 驗證差分導數與羅必達極限', () => {
const f = (x: number) => x * x;
const h = 1e-6;
expect((f(1 + h) - f(1 - h)) / (2 * h)).toBeCloseTo(2, 6);
expect(Math.sin(5 * 1e-6) / 1e-6).toBeCloseTo(5, 6);
const bigX = 1e6;
expect((3 * bigX ** 2 + 5 * bigX) / (2 * bigX ** 2 - 1)).toBeCloseTo(1.5, 4);
});
it('C1-DERIVATIVE-CHAIN-RULE & C1-IMPLICIT-DIFF: 驗證連鎖律與隱函數微分', () => {
const h = 1e-6;
const f1 = (x: number) => (3 * x * x + 1) ** 4;
expect((f1(1 + h) - f1(1 - h)) / (2 * h)).toBeCloseTo(1536, 3);
const c = (t: number) => 20 * Math.exp(-0.25 * t);
expect((c(4 + h) - c(4 - h)) / (2 * h)).toBeCloseTo(-5 * Math.exp(-1), 6);
expect(-(2 * 1 + 2) / (1 + 2 * 2)).toBeCloseTo(-0.8, 10);
});
it('C1-CURVE-ANALYSIS: 驗證極值與閉區間最小值', () => {
const vals = [0, 2, 3].map((x) => x * x - 4 * x + 5);
expect(Math.min(...vals)).toBe(1);
});
it('C1-INTEGRAL-FTC & C1-INTEGRAL-TECHNIQUES: 驗證上下黎曼和夾擠、定積分、AUC 與 u-sub 數值積分', () => {
const nR = 20;
const dxR = 2 / nR;
let lower = 0;
let upper = 0;
for (let i = 0; i < nR; i++) {
lower += (i * dxR) ** 2 * dxR;
upper += ((i + 1) * dxR) ** 2 * dxR;
}
expect(lower).toBeLessThan(8 / 3);
expect(upper).toBeGreaterThan(8 / 3);
expect(upper - lower).toBeCloseTo((4 * 2) / nR, 10);
const aucExact = 20 * (1 - Math.exp(-2));
expect(aucExact).toBeCloseTo(17.2933, 3);
const n = 2000;
const dx = 2 / n;
let sum = 0;
for (let i = 0; i < n; i++) {
const x = (i + 0.5) * dx;
sum += 3 * x * x * (x ** 3 + 1) ** 2 * dx;
}
expect(sum).toBeCloseTo(728 / 3, 2);
});
it('C1-VOLUME-WASHER-SHELL: 驗證墊片法、平移軸與柱殼法旋轉體體積', () => {
const n = 2000;
let washer1 = 0;
for (let i = 0; i < n; i++) {
const x = (i + 0.5) / n;
washer1 += Math.PI * (x - x ** 4) * (1 / n);
}
expect(washer1).toBeCloseTo((3 * Math.PI) / 10, 3);
let washerShift = 0;
for (let i = 0; i < n; i++) {
const x = (i + 0.5) / n;
washerShift += Math.PI * ((x + 1) ** 2 - (x ** 2 + 1) ** 2) * (1 / n);
}
expect(washerShift).toBeCloseTo((7 * Math.PI) / 15, 3);
let shell1 = 0;
for (let i = 0; i < n; i++) {
const x = (2 * (i + 0.5)) / n;
shell1 += 2 * Math.PI * x * (2 * x - x * x) * (2 / n);
}
expect(shell1).toBeCloseTo((8 * Math.PI) / 3, 2);
expect(Math.PI * (2 ** 2 - 1 ** 2) * 3).toBeCloseTo(9 * Math.PI, 10);
expect(2 * Math.PI * (2 ** 4 / 4)).toBeCloseTo(8 * Math.PI, 10);
// Lec 11-13 additions: int_0^3 1/(9+x^2)dx = pi/12, int_0^2 |x^2-x|dx = 1, dy-area = 18, washer y=x & x^2 = 2pi/15
expect((1 / 3) * Math.atan(3 / 3)).toBeCloseTo(Math.PI / 12, 10);
expect(1 / 6 + 5 / 6).toBeCloseTo(1, 10);
expect((-(4 ** 3) / 6 + 4 ** 2 / 2 + 16) - (-((-2) ** 3) / 6 + (-2) ** 2 / 2 - 8)).toBeCloseTo(18, 10);
expect(Math.PI * (1 / 3 - 1 / 5)).toBeCloseTo((2 * Math.PI) / 15, 10);
});
it('期末考範圍講義範例驗證（Calculus VIII ~ X 新增例題數值檢驗）', () => {
const g = (x: number) => 1 + 2 * x + x ** 2 + 3 * x ** 3;
const gHat = (x: number) => 7 + 13 * (x - 1) + 10 * (x - 1) ** 2;
expect(gHat(1)).toBeCloseTo(g(1), 10);
expect(gHat(1.01)).toBeCloseTo(g(1.01), 4);
const p4 = 1 + 0.1 + 0.01 / 2 + 0.001 / 6 + 0.0001 / 24;
expect(p4).toBeCloseTo(Math.exp(0.1), 5);
let x = 1;
x = x - (Math.exp(x) - x - 2) / (Math.exp(x) - 1);
expect(x).toBeCloseTo(1.1640, 3);
x = x - (Math.exp(x) - x - 2) / (Math.exp(x) - 1);
expect(x).toBeCloseTo(1.1464, 3);
let P = 0;
for (let t = 0; t < 3; t += 1) {
P += 1 * Math.exp(-t);
}
expect(P).toBeCloseTo(1.5032, 3);
const lowerP = 4 * 1.5 + (11 / 4) * 1 + 1 * 0.5;
const upperP = 5 * 1.5 + (19 / 4) * 1 + (11 / 4) * 0.5;
expect(lowerP).toBeCloseTo(9.25, 10);
expect(upperP).toBeCloseTo(13.625, 10);
const steps = 2000;
const h = (Math.PI / 4) / steps;
let trigSum = 0;
for (let i = 0; i < steps; i++) {
const t = (i + 0.5) * h;
const sec = 1 / Math.cos(t);
const tan = Math.tan(t);
trigSum += sec * (2 * tan - 5 * sec) * h;
}
expect(trigSum).toBeCloseTo(2 * Math.SQRT2 - 7, 3);
});
it('C2-ODE-LOGISTIC-EULER: 驗證羅吉斯歐拉法步驟與解析解', () => {
const r = 0.5;
const K = 100;
let N = 20;
const dt = 1;
N = N + dt * r * N * (1 - N / K);
expect(N).toBeCloseTo(28, 10);
N = N + dt * r * N * (1 - N / K);
expect(N).toBeCloseTo(38.08, 10);
const exactN2 = (K * 20) / (20 + (K - 20) * Math.exp(-r * 2));
expect(exactN2).toBeCloseTo(40.461, 3);
});
it('C2-PROB-BAYES: 驗證貝氏定理例題與練習題的陽性預測值與機率總和', () => {
const pPos = 0.95 * 0.01 + 0.1 * 0.99;
const pNeg = 0.05 * 0.01 + 0.9 * 0.99;
expect(pPos + pNeg).toBeCloseTo(1, 10);
expect((0.95 * 0.01) / pPos).toBeCloseTo(0.0875576, 5);
const ppv2 = (0.8 * 0.1) / (0.8 * 0.1 + 0.1 * 0.9);
expect(ppv2 * 100).toBeCloseTo(47.0588, 3);
const seqOdds = (0.01 / 0.99) * 9.5 * 9.5;
expect(seqOdds / (1 + seqOdds)).toBeCloseTo(0.47688, 4);
const spamPost = (0.7 * 0.2) / (0.7 * 0.2 + 0.05 * 0.8);
expect(spamPost).toBeCloseTo(7 / 9, 10);
});
it('C2-IMPROPER-INTEGRAL: 驗證無窮區間廣義積分與藥物 AUC_{0->inf}', () => {
expect(12 / 0.4).toBeCloseTo(30, 10);
expect(1 / (3 - 1)).toBeCloseTo(0.5, 10);
});
it('C2-PHASE-PLANE-NULLCLINES: 驗證掠食者-被捕食者與競爭系統平衡點', () => {
expect(2 * (1.2 - 0.6 * 2)).toBeCloseTo(0, 10);
expect(2 * (-0.8 + 0.4 * 2)).toBeCloseTo(0, 10);
const xStar = 5 / 7;
const yStar = 4 / 7;
expect(1 - xStar - 0.5 * yStar).toBeCloseTo(0, 10);
expect(1 - yStar - 0.6 * xStar).toBeCloseTo(0, 10);
});
it('C2-MULTIVAR-PARTIAL-DOUBLE: 驗證偏導數、矩形與極座標二重積分', () => {
expect(6 * 1 * 2 ** 3).toBe(48);
expect((2 ** 4 / 4) * 2 * Math.PI).toBeCloseTo(8 * Math.PI, 10);
});
it('C2-RV-DISCRETE: 驗證 Binomial、Geometric 與 Poisson 機率總和與期望/變異數', () => {
expect(10 * 0.8).toBeCloseTo(8, 10);
expect(10 * 0.8 * 0.2).toBeCloseTo(1.6, 10);
expect(1 / 0.25).toBeCloseTo(4, 10);
expect(Math.exp(-3) + (1 - Math.exp(-3))).toBeCloseTo(1, 10);
});
it('C2-RV-CONTINUOUS: 驗證 pdf 正規化、Exponential 等待時間與 Normal 標準化', () => {
expect(0.5 * (2 ** 2 / 2)).toBeCloseTo(1, 10);
expect(1 - Math.exp(-2 * 0.5)).toBeCloseTo(0.63212, 4);
expect((85 - 70) / Math.sqrt(100)).toBeCloseTo(1.5, 10);
});
it('新增模擬考型題驗算：有理化極限、根式連鎖律、區間平均值與 ln(x) 分部積分', () => {
expect((Math.sqrt(1e-8 + 4) - 2) / 1e-8).toBeCloseTo(0.25, 5);
const h = 1e-6;
const f = (x: number) => Math.sqrt(4 * x + 5);
expect((f(1 + h) - f(1 - h)) / (2 * h)).toBeCloseTo(2 / 3, 6);
expect((2 ** 3 - 0) / 2).toBe(4);
expect((Math.E * 1 - Math.E) - (1 * 0 - 1)).toBeCloseTo(1, 10);
expect(3 + (1 / 6) * (9.6 - 9)).toBeCloseTo(3.1, 10);
expect(2 - (2 ** 3 - 10) / (3 * 2 ** 2)).toBeCloseTo(13 / 6, 10);
const y1 = 1 + 0.5 * (0 + 2 * 1);
const y2 = y1 + 0.5 * (0.5 + 2 * y1);
expect(y2).toBeCloseTo(4.25, 10);
expect(2 * 2 ** 3 - 2 * 2 ** 2 + 2 * 2 + 3).toBe(15);
expect(1e-6 ** 1e-6).toBeCloseTo(1, 4);
expect(1 + 0.2 + 0.5 * 0.2 ** 2).toBeCloseTo(1.22, 10);
expect(2 ** 4 + 2 ** 3 - 2 * 2 ** 2 - 3 * 2 + 4).toBe(14);
expect(4 * (3 / 2) + (11 / 4) * 1 + 1 * (1 / 2)).toBeCloseTo(9.25, 10);
});
});
