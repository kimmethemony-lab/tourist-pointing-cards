# Korea Pointing Cards (관광객 다국어 포인팅 카드)

방한 외국인 관광객이 **말이 통하지 않는 현장에서 폰 화면을 직원에게 그대로 보여 주는** 무료 정적 웹툴.
서버·DB·로그인·외부 API·CDN 0개. 파일만 열면 동작하고, GitHub Pages에 폴더째 올리면 그대로 배포된다.

- 기본 언어: **English** / 日本語 / 繁體中文 (버튼 한 번으로 전환, 선택은 브라우저에 저장)
- 카드 본문: **한국어 원문이 크게(직원용)**, 아래에 선택 언어 뜻 + 로마자 발음(작은 글씨)
- 구성: **7개 카테고리 · 94장** (기본 9 / 식당 14 / 알레르기·식이 13 / 쇼핑·텍스리펀 12 / 카페·편의점 14 / 교통·택시 15 / 약국·응급 17)
- Show Staff(전체화면 크게 보기), My Pack(즐겨찾기, localStorage), 인쇄/PDF 저장 시트, 오프라인 캐시(Service Worker), 링크 복사, 홈 화면 추가 안내

## 파일 구조

```
index.html            화면 (헤더·검색·카테고리·카드 그리드·전체화면 모달·인쇄 시트 뼈대, 기본 영어 문구 포함)
styles.css            모바일 퍼스트 스타일 + Show Staff 고대비 모달 + @media print 시트
cards.js              카드 데이터 94장 (ko/en/ja/zh/romaja) + 카테고리 + UI 문구(en/ja/zh)
app.js                언어 전환·검색·카테고리 필터·즐겨찾기·모달·인쇄·링크 복사·SW 등록
sw.js                 오프라인 캐시 (동일 출처 정적 파일만 cache-first)
og-image.png          1200×630 공유 이미지 (tools/make_og_image.py로 재생성)
favicon.svg           말풍선 + '가' 아이콘
robots.txt            크롤링 허용 + sitemap
sitemap.xml           단일 URL 사이트맵
README.md             이 문서
MONETIZATION_PLAN.md  트래픽 붙은 뒤 확장팩($5~7 PDF)·eSIM/공항 이동 제휴 설계
tools/make_og_image.py  og-image.png 생성 스크립트 (PIL + 시스템 한글 폰트)
tests/
  validate_data.mjs   카드·UI 데이터 검증 (누락/빈 문자열/오타 패턴/번체·가나 혼입 등)
  validate_site.py    HTML·SEO·JSON-LD·상대경로·CSS·JS 문법·SW 에셋·og 크기 검증
  dom_test.mjs        jsdom으로 UI 흐름 검증 (필터/검색/즐겨찾기/모달/인쇄/복사/URL 딥링크)
  browser_check.py    헤드리스 Chromium 390×844 모바일 뷰포트 실화면 점검 + 스크린샷
  screenshots/        browser_check.py가 저장하는 모바일 스크린샷
previews/             보고용 대표 스크린샷
```

## 로컬에서 보기

`index.html`을 브라우저로 열면 끝. (`file://`에서도 동작. Service Worker만 `https://`/`http://`에서 등록된다.)

로컬 서버로 확인하려면:

```bash
cd products/tourist-pointing-cards
python3 -m http.server 8000
# http://localhost:8000/
```

딥링크 예시: `?lang=ja`, `?cat=allergy`, `?q=peanut`, `?lang=zh&cat=pharmacy`, `?fav=1`(My Pack 열기)

## 검증

```bash
# 1) 데이터 검증 (Node 필요)
node tests/validate_data.mjs

# 2) 사이트 구조·SEO·문법 검증 (Python 3, node 있으면 JS 문법도 확인)
python3 tests/validate_site.py

# 3) UI 흐름 테스트 (jsdom; 없으면 skip)
NODE_PATH=/path/to/node_modules node tests/dom_test.mjs

# 4) 실제 브라우저 모바일 뷰포트 점검 (Playwright + Chromium)
CHROME_BIN=/path/to/chrome-headless-shell python3 tests/browser_check.py
#    (시스템에 없는 공유 라이브러리가 필요하면 LIB_DIR=/path/to/libs 도 함께 지정)

# og-image 재생성
python3 tools/make_og_image.py
```

- `validate_data.mjs`: 94장의 ko/en/ja/zh/romaja 누락·공백·중복 id·카테고리 접두사·한국어 문장부호·일본어 가나 포함·번체 중국어 간체 혼입·UI 문구 템플릿(`{n}`, `{ko}`)까지 검사.
- `validate_site.py`: 필수 파일, `app.js`가 쓰는 id와 HTML id 일치, data-ui 키 존재, 외부 CDN 0건, JSON-LD 유효성, CSS 중괄호/필수 셀렉터, `sw.js` 에셋 목록, sitemap/robots/favicon 유효성, og-image 1200×630.
- `dom_test.mjs`: 첫 렌더 94장, 언어 전환(ja/zh) 및 `localStorage` 저장, 카테고리 필터, 검색, 알레르기 배너, 즐겨찾기 추가/해제 및 새 세션 복원, My Pack 보기, Show Staff 모달 열기/다음·이전/Esc 닫기, 알레르기 모달 안내문, 인쇄 시트 내용/장수, 링크 복사, URL 딥링크.
- `browser_check.py`: 390×844에서 가로 스크롤 없음, 카드 탭 → 모달 한국어 글자 크기(≥40px)·고대비 배경(검정/흰색)·전체화면 채움, 터치 타깃 ≥44px, 카테고리/언어 전환, 검색, 즐겨찾기, 인쇄 CSS(2단·앱 숨김)+A4 PDF 생성, 링크 복사, 서비스워커 오프라인 리로드 후 94장 유지, 콘솔 오류 0, 데스크톱 다단 그리드. 스크린샷은 `tests/screenshots/`와 `previews/`에 저장.

## 배포 (GitHub Pages, 무료)

1. 저장소 이름을 `tourist-pointing-cards`로 만들면 `index.html`·`sitemap.xml`·`robots.txt`의 도메인(`https://kimmethemony-lab.github.io/tourist-pointing-cards/`)이 그대로 맞는다.
   다른 이름·도메인이면 세 파일의 URL만 바꾸면 된다.
2. 업로드할 파일: `index.html`, `styles.css`, `cards.js`, `app.js`, `sw.js`, `favicon.svg`, `og-image.png`, `robots.txt`, `sitemap.xml` (README·MONETIZATION_PLAN·tests는 선택).
3. Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)` → Save.
4. 배포 후 `https://<도메인>/` 200 확인, 폰에서 열어 홈 화면 추가 → 비행기 모드로 오프라인 동작 확인.
5. (선택) GitHub Pages는 커스텀 도메인 미사용 시 `https://<user>.github.io/<repo>/` 하위 경로로 서빙되며, 이 사이트는 전부 상대 경로라 그대로 동작한다.

### 오프라인 동작 메모
- 첫 방문(온라인) 시 `sw.js`가 `index.html`·`styles.css`·`cards.js`·`app.js`·`favicon.svg`·`og-image.png`를 캐시한다.
- 이후 같은 출처 요청은 cache-first라 비행기 모드에서도 열린다.
- 파일을 고쳐 재배포하면 `sw.js`의 `CACHE` 이름을 `korea-pointing-cards-v2`처럼 올려야 캐시가 갱신된다.
- `file://`로 연 경우 Service Worker는 등록되지 않지만, 파일 자체가 로컬이라 오프라인으로 열린다.

## 카드 추가·수정 방법

1. `cards.js`의 `cards` 배열에 카드 객체를 추가한다.
   ```js
   {
     id: "rest-15", cat: "restaurant",
     ko: "공기밥 하나 더 주세요.",          // 직원에게 크게 보여 줄 한국어 (문장부호로 끝내기)
     en: "One more bowl of rice, please.",
     ja: "ご飯をもう一杯ください。",
     zh: "請再給我一碗白飯。",                 // 繁體中文 (臺灣 용어)
     romaja: "Gonggibap hana deo juseyo"      // 국어의 로마자 표기
   }
   ```
   - 알레르기 카테고리 카드는 `flag: "allergy"`를 붙여야 Show Staff 화면 아래에 한국어 안전 안내문이 함께 표시된다.
   - id는 카테고리 접두사 + 2자리 번호 (`basic-`, `rest-`, `aller-`, `shop-`, `cafe-`, `trans-`, `pharm-`).
2. `node tests/validate_data.mjs` → 0 errors 확인.
3. `index.html`의 정적 숫자(94, meta description)와 `og-image.png` 문구는 필요할 때 함께 고친다.
4. `sw.js`의 `CACHE` 버전을 올리고 재배포.

## 지켜지는 안전·개인정보 원칙

- 계정 가입·로그인·결제·추적·광고 스크립트 없음. 즐겨찾기와 언어 선택만 `localStorage`에 저장되고 기기 밖으로 나가지 않는다.
- 의학적 진단·처방 문구 없음. 약국 카드는 "○○약 있어요?"처럼 증상·품목을 직원에게 보여 주는 표현만 담는다.
- 알레르기 카테고리 상단 배너와 Show Staff 화면에 **"공용 주방 조리로 100% 무함유 보장 불가"** 안내를 영어·일본어·번체중국어·한국어로 표시한다.
- 응급 카드는 119(구급차)·1330(관광통역안내)·1339(응급의료 상담) 번호를 함께 안내한다.
