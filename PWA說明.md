# STARNING PWA 安裝包說明

## 放進 GitHub 的檔案（全部放在網站根目錄，跟 index.html 同一層）

| 檔案 | 新增／修改 | 用途 |
| --- | --- | --- |
| index.html | 修改 | head 加上 manifest 連結、theme-color、iOS 安裝設定，並註冊 service worker |
| manifest.webmanifest | 新增 | App 名稱、圖示、standalone 模式、主題色 |
| sw.js | 新增 | 離線快取與更新策略 |
| icon-192.png、icon-512.png | 新增 | App 圖示（一般） |
| icon-maskable-192.png、icon-maskable-512.png | 新增 | App 圖示（maskable，星星都在安全區內） |

## 以後更新網站時

只要改了網站內容，打開 sw.js，把第一行的 `VERSION` 改成新日期（例如 '2027-01-05'）再上傳。
網頁本身是「網路優先」，就算忘了改也會先拿最新版；改 VERSION 是為了清掉舊快取。

## 顏色說明

- 圖示只用品牌標誌：星際藍 #142B4A 底色 + 白色手繪星星，沒有其他補充顏色。
- theme-color 和 background_color 也是星際藍 #142B4A。

## 推上 GitHub 後怎麼驗證

1. 用 Chrome 打開 https://starning1020-sys.github.io/ ，按 F12（Mac：Option+Command+I）打開 DevTools，切到 **Application**。
2. **Manifest**：看到名稱 STARNING 星凝、顯示模式 standalone、四張圖示都有預覽，而且沒有紅色錯誤。
3. **Service workers**：sw.js 的狀態是綠點 **activated and is running**。
4. **Cache storage**：有一個 `starning-2026-12-21`，裡面有 index.html、react.js、圖示等檔案。
5. 離線測試：Service workers 那頁勾 **Offline**，重新整理頁面，首頁還能打開就成功了。測完記得取消勾選。
6. 安裝：網址列右邊出現「安裝」圖示（電腦）或選單裡的「安裝應用程式／加到主畫面」（手機），安裝後從桌面開啟，應該沒有網址列。
