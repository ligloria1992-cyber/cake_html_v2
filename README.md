# 慢焙小室 Slow Bake Studio｜網站部署及設定說明

## 目錄結構
```text
├── index.html          # 首頁（獨立 HTML）
├── products.html       # 產品及價目表（獨立 HTML）
├── about.html          # 自我介紹及門市資料（獨立 HTML）
├── css/
│   └── style.css       # 全站樣式表
├── js/
│   └── main.js         # 選單、產品篩選及 GTM dataLayer 事件
├── images/             # 蛋糕及小店照片
├── sitemap.xml         # 搜尋引擎網站地圖
├── robots.txt          # 搜尋引擎爬蟲設定
└── vercel.json         # Vercel 靜態部署設定
```

## 上線前需要替換的 3 個項目
1. **真實網址**：將 `index.html`、`products.html`、`about.html`、`sitemap.xml` 及 `robots.txt` 內的 `https://www.slowbakestudio.hk` 換成你的自訂網域。
2. **WhatsApp 號碼**：將所有檔案內的 `8526542xxxx` 及 `6542-xxxx` 換成你的完整香港電話號碼（例如 `85265421234`）。
3. **Google Tag Manager (GTM)**：將 3 頁 HTML 內的 `GTM-XXXXXXX` 換成你的 GTM 容器編號。

## GTM 設定 GA4 `whatsapp_click` 事件步驟
網站已於 `js/main.js` 內建 `dataLayer.push`，點擊任何 WhatsApp 連結都會送出以下資料：
- `event`: `"whatsapp_click"`
- `cake_name`: 蛋糕名稱或點擊來源
- `cake_price`: 蛋糕價錢
- `click_location`: 按鈕位置（如 `header`、`hero`、`products_grid`、`floating_button`）

在 GTM 後台設定：
1. 新增 **觸發條件 (Trigger)**：類型選「自訂事件 (Custom Event)」，事件名稱填 `whatsapp_click`。
2.（可選）新增 **資料層變數 (Data Layer Variable)**：`cake_name`、`cake_price`、`click_location`。
3. 新增 **代碼 (Tag)**：類型選「Google Analytics: GA4 事件」，事件名稱填 `whatsapp_click`，綁定上述觸發條件並發佈即可。

## 部署上 Vercel
1. 將整個資料夾上傳至 GitHub Repository，或在資料夾內執行 `npx vercel`。
2. 在 Vercel 專案設定 **Settings → Domains** 加入你的自訂網址，並按指示設定 DNS（`A` 或 `CNAME` 記錄）即可自動啟用 HTTPS。
