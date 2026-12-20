# JLAB 공식 홈페이지

- 주소: https://waitingsky7-hani.github.io/JLAB/ (저장소 이름이 대문자 JLAB이라 주소도 대문자)
- 회사: **JLAB (제이랩)** — Journal(기록) + Laboratory(연구소) = 기록을 연구하는 회사
- 브랜드: **봄날 (BOM NAL)** — 진료·복용약·병원별 기록을 가족이 함께 남기는 건강기록 앱
- 마스코트: **봄이** (1살 — 초록 베레모, 수첩, 노란 몽땅연필)

## 문구 바꾸기 (1분)

**`content.js` 한 파일만 고치면 됩니다.** 따옴표 안의 글자만 바꿔 커밋한 뒤 **main과 gh-pages 두 브랜치에 함께 푸시**하면 1분 안에 주소에 반영됩니다.

```
git commit -am "문구 수정"
git push origin main main:gh-pages
```

(GitHub Pages가 `gh-pages` 브랜치의 `/`를 보고 배포합니다. `main`에만 올리면 라이브 주소는 바뀌지 않습니다.)
GitHub 웹에서 고칠 때는 `gh-pages` 브랜치의 `content.js`를 직접 고쳐야 바로 반영됩니다.
`<strong>`, `<em>`, `<br>` 같은 HTML 태그도 그대로 넣을 수 있습니다.

- 첫 화면: `hero.kicker` · `hero.who`(우린) · `hero.record`(기록) · `hero.eul`(을) · `hero.study`(연구) · `hero.rest`(합니다.) · `hero.en`
- 슬로건: `slogan.text`
- JLAB 소개: `jlab.*`
- 봄날: `bomnal.*`
- 봄이: `bomi.*`
- 캠페인 4문장: `campaign.1` ~ `campaign.4`
- 출시 준비 중/문의: `soon.*`
- 푸터: `footer.copy`, `footer.sub`

`index.html`에도 같은 기본 글이 들어 있어 자바스크립트가 꺼져 있어도 읽힙니다.
(`content.js`가 있으면 화면에는 `content.js`의 문구가 우선 표시됩니다.)

## 파일

| 파일 | 하는 일 |
| --- | --- |
| `index.html` | 페이지 뼈대와 기본 문구 |
| `content.js` | **모든 문구를 모아 둔 곳** (문구 수정은 여기서) |
| `style.css` | 색·글씨 크기·배치 |
| `assets/jlab-logo.png` | JLAB 흰색 로고 락업 (204×177) |
| `assets/bomi-1sal.webp` | 봄이 1살 (투명 배경, 620×800) |
| `assets/bomi-1sal.jpg` | 봄이 1살 (검정 배경, 공유 미리보기용) |
| `assets/fonts/gmarket-light.woff` | 지마켓 산스 Light (페이지에 쓰인 글자만 추린 것, 약 23KB) |
| `assets/fonts/gmarket-medium.woff` | 지마켓 산스 Medium (약 24KB) |
| `assets/fonts/gmarket-bold.woff` | 지마켓 산스 Bold (약 23KB) |
| `favicon.svg` | 탭 아이콘 (검정 바탕 + 초록 J) |

## 규칙 메모

- 강조색은 봄날 그린(`#35C759`)만 씁니다. 빨간 낙관·인장 모티프는 쓰지 않습니다.
- 본문 최소 17px, 배경 `#0A0A0A`, 글씨 `#F5F3EE` — 노안 대비 큰 글씨.
- 연락처(전화·이메일·주소)는 공개하지 않습니다. `문의: 준비 중`만 둡니다.
- 폰트를 새 글자로 넓히려면 `assets/fonts`의 지마켓 산스 woff를 다시 만들어 올립니다. 글자가 빠져도 시스템 고딕으로 자동 대체되어 깨지지 않습니다.
