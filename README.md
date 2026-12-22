# Stacked Stack (`stackedstack.com`)

일렉트릭 코발트(`#0101F9`), 스위스 에디토리얼 타이포그래피, 산업용 인쇄물/라벨 시스템, 반투명 뒷면(Reverse-side) 인쇄 비침 레이어, 흐트러진 공간 타이포/도형 모티프, 그리고 미니어처 슬리버 필터 기반 3열 썸네일 카탈로그 그리드로 새로 구축한 포트폴리오 아카이브입니다.

별도의 빌드 도구(`npm`, 번들러 등) 없이 **순수 HTML / CSS / ES Module JavaScript**로 제작되어 GitHub Pages, Vercel, Netlify, Cloudflare Pages 어디에나 즉시 배포할 수 있습니다.

## 폴더 구조

```text
stacked-archive/
├── index.html              # 메인 문서 (히어로, 카탈로그, 어바웃 포스터, 푸터, 모달)
├── css/
│   ├── tokens.css          # 색상 토큰(#0101F9), 타이포, BLUEPRINT 모드 테마
│   ├── backside.css        # 뒷면(Reverse-side) 반투명 비침 레이어 및 크롭 마크
│   ├── print-system.css    # 바코드·스탬프·스펙 티켓·세로 연도 인쇄 시스템
│   ├── layout.css          # 마스트헤드, 코발트 히어로, 카탈로그 그리드, 포스터, 푸터
│   └── modals.css          # 프로젝트 상세 도시에 모달 및 + ADD WORK 업로더
├── js/
│   ├── projects.js         # 포트폴리오 데이터 배열 (여기만 수정해서 작품 추가)
│   ├── graphics.js         # 바코드·조준점·등각 와이어프레임·도형 모티프 SVG 생성기
│   └── app.js              # 필터, 슬리버 연동, 모달, BLUEPRINT 토글, 드래프트 추가
└── assets/projects/        # 1:1 정사각형 스튜디오 썸네일 이미지 (권장 960x960 이상)
```

## 새 포트폴리오 추가하기

### 방법 1: 브라우저에서 즉시 테스트 (`+ ADD WORK`)
1. 사이트 우측 상단 **`+ ADD WORK`** 버튼 클릭
2. 이미지 드래그&드롭 업로드 및 제목·카테고리·설명 입력
3. **`Add to Live Grid ↗`**를 눌러 그리드에서 바로 확인 (브라우저 `localStorage` 임시 저장)
4. **`Copy projects.js Snippet`**으로 생성된 코드 조각 복사

### 방법 2: 코드에 영구 등록
1. 이미지를 `assets/projects/파일명.png`로 저장합니다. (권장: 연한 회색 `#EFEFEF` 배경의 `1:1` 정사각형)
2. `js/projects.js`의 `DEFAULT_PROJECTS` 배열에 복사한 객체를 붙여넣고 `image` 경로를 맞춥니다.
3. 저장소에 커밋·푸시하면 자동으로 사이트에 반영됩니다.

## `stackedstack.com` 배포 가이드

- **Vercel / Netlify / Cloudflare Pages**: `PLo6/stacked-archive` 저장소 연결 → Build Command 비움, Output Directory `.` (루트) → Custom Domain에 `stackedstack.com` 연결
- **GitHub Pages**: Repository Settings → Pages → Branch `main` / `/ (root)` 선택 → Custom domain에 `stackedstack.com` 입력
