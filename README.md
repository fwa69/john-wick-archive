# John Wick Series Archive

존 윅 1~4편과 《발레리나(Ballerina)》까지 이어지는 세계관을 탐색할 수 있는 인터랙티브 웹 아카이브입니다.
무거운 외부 프레임워크나 불필요한 의존성을 덜어내고, 정적 웹 기반의 빠른 로딩과 세계관 몰입형 UI/UX에 집중해 구성했습니다.

## 주요 기능

- **오리진 & 비하인드 인트로 (`index.html`)**
  - **The Origin of John Wick**: 각본가 데릭 콜스태드, 키아누 리브스, 윌렘 대포, 랜스 레딕으로 이어지는 제작 계기와 캐릭터 해석 소개
  - **Behind the Scenes**: 타란 택티컬 실전 사격 훈련, 《존 윅 3: 파라벨룸》 뉴욕 도심 승마 추격전, 《존 윅 4》 파리 개선문 로터리 총격전 촬영 비하인드 수록
  - **스크롤 인터랙션 & 사이드 장식**: 떨어지는 콘티넨탈 금화, 피의 표식 마커와 명대사, 스크롤 연동 총알 발사 트랙, 섹션별 등장 애니메이션 적용
- **시리즈 아카이브 & 뮤지엄 (`main.html`, `museum.html`)**
  - 1~5편(발레리나 포함) 세계관 탐색 및 주요 무기·장비·소품 아카이브 제공
- **챕터별 인물 아카이브 (`johnwick1.html` ~ `johnwick5.html`)**
  - `data/characters.json` 데이터를 기반으로 각 작품 등장 인물 목록 렌더링
  - 인물 검색 및 세력(`faction`) 필터링 지원
- **인물 상세 프로필 (`character.html`)**
  - 쿼리 파라미터(`?id=...`)로 선택한 인물의 원문/번역 대사, 기본 정보(`meta`), 갤러리 이미지, 상세 바이오(`bio`) 출력
- **콘티넨탈 현상금 보드 & 인물 관계도**
  - **Continental Bounty Board**: 코드네임, 챕터, 현상금 등급, 한줄 감상평을 `localStorage`에 저장·필터·삭제할 수 있는 세계관 컨셉 리뷰 보드
  - **Syndicate Relationship Map**: `characters.json`의 등장 편수, 소속, 관계(`relations`) 데이터를 바탕으로 인물 간 연결을 탐색하고 상세 페이지로 이동하는 인터랙티브 뷰

## 프로젝트 구조

```text
frontend/
├── index.html            # 영화 탄생 계기 & 촬영 비하인드 인트로 페이지
├── main.html             # 메인 세계관 탐색 페이지
├── museum.html           # 무기 및 소품 아카이브 페이지
├── johnwick1.html        # Chapter 1 인물 아카이브
├── johnwick2.html        # Chapter 2 인물 아카이브
├── johnwick3.html        # Chapter 3 인물 아카이브
├── johnwick4.html        # Chapter 4 인물 아카이브
├── johnwick5.html        # Chapter 5: Ballerina 인물 아카이브
├── character.html        # 인물 상세 페이지
├── style.css             # 레이아웃, 카드 비율 및 스타일 정의
├── script.js             # 카드 이벤트, 스크롤 제어, 시네마틱 전환 로직
├── data/
│   └── characters.json   # 1~5편 및 발레리나 캐릭터 데이터
├── image/
│   ├── intro/            # 인트로 인물·비하인드 GIF/이미지 및 트랙 에셋
│   └── ...               # 포스터 및 캐릭터 카드/상세 이미지
└── video/                # 시네마틱 전환용 GIF 에셋
