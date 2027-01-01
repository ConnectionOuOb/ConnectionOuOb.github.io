# ConnectionOuOb.github.io

個人作品集網站：[https://connectionouob.github.io/](https://connectionouob.github.io/)

英文說明：[README.md](README.md)

## 授權

本儲存庫沒有 `LICENSE` 檔。未授予任何開源授權。

## 分支

- `main`：正式站。GitHub Actions 建置 `dist/` 後部署 Pages。
- `dev`：只做預覽建置，產物為 `pages-preview` artifact。

## 本機

```bash
python3 scripts/test_build.py
python3 scripts/build.py
python3 -m http.server --directory dist 8080
```

## 已發布 Demo

經典圖譜改由對應專案儲存庫發布在 `https://connectionouob.github.io/<RepoName>/`。本使用者網站不再保留名為 `Laozi`、`Mencius`、`TheAnalects`、`YiFangJhen`、`Zhuangzi` 的目錄，以免蓋住那些專案 Pages 路徑。舊路徑如 `/zhuangzi/` 會轉到專案路徑。

| 名稱 | 原始碼 | Demo |
| :--- | :--- | :--- |
| Flutter Molecule | [FlutterMol](https://github.com/ConnectionOuOb/FlutterMol) | [/FlutterMol/](https://connectionouob.github.io/FlutterMol/) |
| Resume Generator | [Resume_Generator](https://github.com/ConnectionOuOb/Resume_Generator) | [/resume-generator/](https://connectionouob.github.io/resume-generator/) |
| Protein Agent | [ProteinAgentV1](https://github.com/ConnectionOuOb/ProteinAgentV1) | [/ProteinAgent/](https://connectionouob.github.io/ProteinAgent/) |
| Github Profile | [GithubProfile](https://github.com/ConnectionOuOb/GithubProfile) | — |
| Blank App Codebase | [Blank-App-Codebase](https://github.com/ConnectionOuOb/Blank-App-Codebase) | — |
| Video Tool | [Video-Tool](https://github.com/ConnectionOuOb/Video-Tool) | — |
| 莊子通覽圖 | [Zhuangzi](https://github.com/ConnectionOuOb/Zhuangzi) | [/Zhuangzi/](https://connectionouob.github.io/Zhuangzi/) |
| 易方陣 | [YiFangJhen](https://github.com/ConnectionOuOb/YiFangJhen) | [/YiFangJhen/](https://connectionouob.github.io/YiFangJhen/) |
| 道德經通覽圖 | [Laozi](https://github.com/ConnectionOuOb/Laozi) | [/Laozi/](https://connectionouob.github.io/Laozi/) |
| 論語全覽圖 | [TheAnalects](https://github.com/ConnectionOuOb/TheAnalects) | [/TheAnalects/](https://connectionouob.github.io/TheAnalects/) |
| 孟子全覽圖 | [Mencius](https://github.com/ConnectionOuOb/Mencius) | [/Mencius/](https://connectionouob.github.io/Mencius/) |
| 茶、易經 | [TeaHexagram](https://github.com/ConnectionOuOb/TeaHexagram) | [/TeaHexagram/](https://connectionouob.github.io/TeaHexagram/) |
| Text Classifier | [Text_Classifier](https://github.com/ConnectionOuOb/Text_Classifier) | — |
| ScanUbuntu | [ScanUbuntu](https://github.com/ConnectionOuOb/ScanUbuntu) | — |
| Translation Server | [TranslationServer](https://github.com/ConnectionOuOb/TranslationServer) | — |
| Random String Detection | [RandomStringDetection](https://github.com/ConnectionOuOb/RandomStringDetection) | — |
| PDF Viewer | [PDF_Viewer](https://github.com/ConnectionOuOb/PDF_Viewer) | — |
| Exchange Rate Bot | [ExchangeRateBot](https://github.com/ConnectionOuOb/ExchangeRateBot) | — |
| gRPC Golang-Python | [gRPC_Golang-Python](https://github.com/ConnectionOuOb/gRPC_Golang-Python) | — |
| Share Notebook | [Share-Notebook](https://github.com/ConnectionOuOb/Share-Notebook) | — |
| NTHU Course Finder | 不公開 | [/NTHU-CourseFinder/](https://connectionouob.github.io/NTHU-CourseFinder/) |

`/TeaHexagram/` 與 `/ebook/` 仍轉到 [nycu-tce.github.io](https://nycu-tce.github.io/) 的對應路徑。
