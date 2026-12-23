# 教材模塊資料格式建議

每個教材節點應獨立管理，建議欄位：

```json
{
  "id": "C1-DERIVATIVE-CHAIN-RULE",
  "title": "連鎖律",
  "englishTitle": "Chain Rule",
  "courseTags": ["C1"],
  "weeks": [5],
  "priority": "P0",
  "difficulty": "L2",
  "prerequisites": ["HS-FUNCTION-COMPOSITION", "C1-DERIVATIVE-POWER-RULE"],
  "related": ["C1-IMPLICIT-DIFFERENTIATION"],
  "learningObjectives": ["辨認複合函數", "正確使用連鎖律"],
  "contentStatus": "planned",
  "sections": {
    "intuition": "",
    "definition": "",
    "formula": "",
    "conditions": "",
    "workedExamples": [],
    "commonErrors": [],
    "quickReview": "",
    "practice": [],
    "visualization": {}
  }
}
```

`contentStatus` 建議值：`planned`、`draft`、`reviewed`、`verified`。只有經過數學檢查的內容才能標為 `verified`。
