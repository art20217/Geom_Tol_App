# 專案除錯與故障排除指南 (Troubleshooting Guide)

這份文件記錄了開發過程中可能遇到的常見問題及其標準解決流程。

## 1. PowerShell 權限錯誤 (PSSecurityException)

### 🔴 狀況 (Symptoms)
在 Windows 終端機 (PowerShell) 執行 `npm`、`yarn` 或 `vite` 等指令時，出現以下紅色錯誤訊息：

```text
npm : 因為這個系統上已停用指令碼執行，所以無法載入 C:\Program Files\nodejs\npm.ps1 檔案。
...
+ CategoryInfo          : SecurityError: (:) [], PSSecurityException
+ FullyQualifiedErrorId : UnauthorizedAccess
```

### 🧐 原因 (Root Cause)
Windows PowerShell 預設的**執行策略 (Execution Policy)** 為 `Restricted`，為了安全起見，它會封鎖所有未經簽章或外部的腳本 (.ps1) 執行。
當您執行 `npm` 時，系統實際上是在呼叫 `npm.ps1`，因此被視為腳本執行而被攔截。

### ✅ 標準解決流程 (Solution)

我們不需要降低整台電腦的安全性，只需要調整**當前使用者**的權限即可。

1.  **開啟 PowerShell** (不一定要用系統管理員身分，普通身分即可)。
2.  **執行以下修復指令**：

    ```powershell
    Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned -Force
    ```

    *   `RemoteSigned`：意指您自己寫的腳本可以直接跑，但從網路上抓下來的腳本必須要有數位簽章才給跑。這是兼顧開發便利與資安的標準設定。
    *   `-Scope CurrentUser`：只改目前使用者的設定，不影響系統其他角落。

3.  **驗證**：
    再次輸入原本報錯的指令 (例如 `npm install`)，應可正常執行。

---
*文件維護者: Antigravity*
*最後更新: 2025-12-17*
