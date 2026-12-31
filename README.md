# ConnectionOuOb.github.io

Personal project site: [https://connectionouob.github.io/](https://connectionouob.github.io/)

個人作品集網站：[https://connectionouob.github.io/](https://connectionouob.github.io/)

## License / 授權

This repository has no `LICENSE` file. No open-source license is granted.

本儲存庫沒有 `LICENSE` 檔。未授予任何開源授權。

## Branches / 分支

- `main`: production. GitHub Actions builds `dist/` and deploys Pages.
- `dev`: preview build only. The compiled site is stored as the `pages-preview` artifact.

- `main`：正式站。GitHub Actions 建置 `dist/` 後部署 Pages。
- `dev`：只做預覽建置，產物為 `pages-preview` artifact。

## Local / 本機

```bash
python3 scripts/test_build.py
python3 scripts/build.py
python3 -m http.server --directory dist 8080
```

## Published demos / 已發布 Demo

Existing demo folders are kept as published. Classics redirects (`Laozi`, `Mencius`, `TheAnalects`, `YiFangJhen`, `zhuangzi`, `TeaHexagram`) are not rewritten here.

既有 Demo 目錄維持原發布內容。經典圖譜轉址頁不在此重寫。

| Name | Source | Demo |
| :--- | :--- | :--- |
| Flutter Molecule | [FlutterMol](https://github.com/ConnectionOuOb/FlutterMol) | [/FlutterMol/](https://connectionouob.github.io/FlutterMol/) |
| Resume Generator | [Resume_Generator](https://github.com/ConnectionOuOb/Resume_Generator) | [/resume-generator/](https://connectionouob.github.io/resume-generator/) |
| Protein Agent | [ProteinAgent](https://github.com/ConnectionOuOb/ProteinAgent) | [/ProteinAgent/](https://connectionouob.github.io/ProteinAgent/) |
| 莊子通覽圖 | [Zhuangzi](https://github.com/ConnectionOuOb/Zhuangzi) | [/zhuangzi/](https://connectionouob.github.io/zhuangzi/) |
| 易方陣 | [YiFangJhen](https://github.com/ConnectionOuOb/YiFangJhen) | [/YiFangJhen/](https://connectionouob.github.io/YiFangJhen/) |
| 道德經通覽圖 | [Laozi](https://github.com/ConnectionOuOb/Laozi) | [/Laozi/](https://connectionouob.github.io/Laozi/) |
| 論語全覽圖 | [TheAnalects](https://github.com/ConnectionOuOb/TheAnalects) | [/TheAnalects/](https://connectionouob.github.io/TheAnalects/) |
| 孟子全覽圖 | [Mencius](https://github.com/ConnectionOuOb/Mencius) | [/Mencius/](https://connectionouob.github.io/Mencius/) |
| 茶、易經 | [TeaHexagram](https://github.com/ConnectionOuOb/TeaHexagram) | [/TeaHexagram/](https://connectionouob.github.io/TeaHexagram/) |
| NTHU Course Finder | not public | [/NTHU-CourseFinder/](https://connectionouob.github.io/NTHU-CourseFinder/) |
| Github Profile | [GithubProfile](https://github.com/ConnectionOuOb/GithubProfile) | — |
| PDF Viewer | [PDF_Viewer](https://github.com/ConnectionOuOb/PDF_Viewer) | — |
