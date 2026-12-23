# Calculus Survival Kit

這個 ZIP 是個人微積分學習系統的「專案規格與課程資料包」，不是已完成的網站程式。

## 內容
- `SKILL.md`：專案總規格、教學原則、技術架構、品質控管與 Antigravity 開發指令。
- `curriculum/calculus1.json`：微積分（一）週次與課程主題。
- `curriculum/calculus2.json`：微積分（二）週次與課程主題。
- `curriculum/knowledge-map.json`：高中先備、微積分（一）（二）、生醫應用的知識模塊架構。
- `curriculum/glossary.json`：核心中英文術語。
- `docs/content-schema.md`：教材模塊資料格式建議。
- `docs/quality-checklist.md`：數學與介面驗收清單。
- `docs/roadmap.md`：分階段開發路線。
- `prompts/antigravity-first-run.md`：可直接貼給 Antigravity 的首次執行指令。

## 使用方式
1. 解壓縮 ZIP。
2. 將 `calculus-survival-kit` 資料夾作為 Antigravity 專案資料夾開啟。
3. 確認 `SKILL.md` 位於專案根目錄。
4. 將 `prompts/antigravity-first-run.md` 的內容貼給 Antigravity。
5. 要求它第一輪只做 Phase 0 規劃，不要直接大量產生教材或整站。

## 重要說明
`SKILL.md` 在這裡是專案規格文件。把它放在根目錄不代表任何 IDE 或 Agent 一定會自動載入；首次提示仍要明確要求 Agent 讀取它。
