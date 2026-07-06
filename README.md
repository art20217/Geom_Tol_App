# 幾何公差查詢器 (Geometric Tolerance Query Tool)

依零件條件推薦幾何公差，或直接查詢標準公差表的工程輔助工具。採 CNS/ISO（ISO 1101）體系用語，資料來源為表 4-5 ~ 4-13（已逐格校驗，見 [DATA_SOURCES.md](DATA_SOURCES.md)）。

## 功能

### 應用場合模式（新手/快速決策）

選擇零件的四項條件，系統依內建規則給出推薦：

- **功能用途**：旋轉軸頸、圓柱配合面、密封面、導軌、法蘭端面、定位孔、鍵槽、一般結構面
- **配合/裝配關係**：無配合／間隙／過渡／緊配，含互換性需求
- **加工與產量**：單件／小批量／量產
- **精度需求等級**：一般／精密／高精密

輸出：建議的公差類型 + IT 等級範圍 + 具體公差值 (μm) + 推薦理由 + 該情境的設計要點。可一鍵「帶入查表」切換至直接查表模式（自動對齊對應的加工法與精度），或「複製紀錄」將條件與推薦結果一併存檔。

> 推薦數值一律由公差表查得、規則只決定類型與等級範圍——**非 AI 生成**，結果可追溯。

### 直接查表模式（熟手/直接查值）

選公差類型（11 種，含符號與被測要素示意圖）→ 輸入被測尺寸 → 依加工法與精度篩選建議 IT 範圍 → 查得公差值，並可與自選 IT 等級對照（顯示嚴格/寬鬆百分比）。附細分加工法可達等級參考表。

### 公差知識庫

每種公差類型內建六欄設計知識：定義（ISO 1101）、白話解釋、標註要點、典型應用、量測方法、常見錯誤與注意事項。

## 開發

```bash
npm install
npm run dev        # 開發伺服器
npm test           # 單元測試（查表邏輯、推薦引擎、規則資料完整性）
npm run build      # 產出 dist/
```

技術棧：React 18 + TypeScript + Vite + Tailwind CSS，純前端、無後端依賴。

## 專案結構

```
src/
  data/                      # 唯一資料層（修改資料只動這裡，守則見 DATA_SOURCES.md）
    toleranceTables.ts       #   表 4-5~4-8 公差值
    capabilityMap.ts         #   表 4-9~4-13 加工能力（簡化版 + 細分版）
    toleranceTypes.tsx       #   11 種公差類型定義（符號/示意圖/對應表格）
    knowledge.ts             #   公差知識庫
    recommendationRules.ts   #   零件條件 → 推薦規則
  lib/
    lookup.ts                # 查表邏輯
    recommend.ts             # 推薦引擎
  hooks/useToleranceQuery.ts # 專家模式狀態
  components/                # UI 元件
```

## 部署

推送到 `main` 會由 GitHub Actions 自動建置並部署到 GitHub Pages（`.github/workflows/deploy.yml`）。

## 免責聲明

本工具提供之公差值為**設計參考**，實際公差選擇須考量零件功能、量測能力與製造成本，最終設計責任由使用者承擔。資料出處、校驗紀錄與勘誤詳見 [DATA_SOURCES.md](DATA_SOURCES.md)。
