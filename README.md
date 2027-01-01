# ConnectionOuOb.github.io

Personal project site: [https://connectionouob.github.io/](https://connectionouob.github.io/)

Traditional Chinese documentation: [README.zh-TW.md](README.zh-TW.md)

## License

This repository has no `LICENSE` file. No open-source license is granted.

## Branches

- `main`: production. GitHub Actions builds `dist/` and deploys Pages.
- `dev`: preview build only. The compiled site is stored as the `pages-preview` artifact.

## Local

```bash
python3 scripts/test_build.py
python3 scripts/build.py
python3 -m http.server --directory dist 8080
```

## Published demos

Classic text maps are served from the matching project repositories at `https://connectionouob.github.io/<RepoName>/`. This user site does not keep folders named `Laozi`, `Mencius`, `TheAnalects`, `YiFangJhen`, or `Zhuangzi`, so those project Pages paths stay available. Legacy aliases such as `/zhuangzi/` redirect to the project path.

| Name | Source | Demo |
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
| NTHU Course Finder | not public | [/NTHU-CourseFinder/](https://connectionouob.github.io/NTHU-CourseFinder/) |

`/TeaHexagram/` and `/ebook/` still redirect to the matching paths on [nycu-tce.github.io](https://nycu-tce.github.io/).
