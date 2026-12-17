# John Wick Series Archive

존 윅 1~4편과 《발레리나(Ballerina)》까지 이어지는 세계관을 탐색할 수 있는 인터랙티브 웹 아카이브입니다.  
무거운 외부 프레임워크나 불필요한 의존성을 덜어내고, 정적 웹 기반의 빠른 로딩과 세계관 몰입형 UI/UX에 집중해 구성했습니다.

---

## 주요 기능

* **시리즈 랜딩 아카이브 (`index.html`)**
  * 1~5편(발레리나 포함) 포스터 카드 그리드 제공 및 카드 호버 시 헤더 프리뷰 전환
  * 작품 선택 시 4초 시네마틱 GIF 전환 오버레이 제공(`SKIP >>` 버튼으로 즉시 이동 가능)
* **챕터별 인물 아카이브 (`johnwick1.html` ~ `johnwick5.html`)**
  * `data/characters.json` 데이터를 기반으로 각 작품 등장 인물 목록 렌더링
  * 인물 검색 및 세력(`faction`) 필터링 지원
* **인물 상세 프로필 (`character.html`)**
  * 쿼리 파라미터(`?id=...`)로 선택한 인물의 원문/번역 대사, 기본 정보(`meta`), 갤러리 이미지, 상세 바이오(`bio`) 출력
* **콘티넨탈 현상금 보드 & 인물 관계도**
  * **Continental Bounty Board:** 코드네임, 챕터, 현상금 등급, 한줄 감상평을 `localStorage`에 저장·필터·삭제할 수 있는 세계관 컨셉 리뷰 보드
  * **Syndicate Relationship Map:** `characters.json`의 등장 편수, 소속, 관계(`relations`) 데이터를 바탕으로 인물 간 연결을 탐색하고 상세 페이지로 이동하는 인터랙티브 뷰

---

## 프로젝트 구조

```text
frontend/
├── index.html            # 메인 랜딩 페이지, 현상금 보드 & 인물 관계도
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
├── image/                # 포스터 및 캐릭터 카드/상세 이미지
└── video/                # 시네마틱 전환용 GIF 에셋

설계 및 개선 포인트
데이터 드리븐 구조: 인물 정보를 characters.json으로 일원화해 신규 캐릭터(발레리나 출연진 등) 추가와 챕터별 필터링을 손쉽게 확장할 수 있도록 구성했습니다.

경량 프론트엔드 전환: 초기 검토하던 무거운 클라이언트 모델·리뷰 구조를 걷어내고, 정적 페이지 + localStorage 기반으로 반응 속도와 유지보수성을 높였습니다.

사용자 흐름 고려: 시네마틱 전환 연출에 SKIP >> 버튼을 두고 뒤로 가기 복귀 시 오버레이 잔상을 초기화해 반복 탐색 시 불편함을 줄였습니다.

실행 방법
fetch()로 data/characters.json을 불러오므로, 파일 직접 열기(file://) 대신 로컬 웹 서버 환경에서 실행하는 것을 권장합니다.

VS Code: Live Server 확장 프로그램으로 index.html 실행

Python:

Bash
cd frontend
python -m http.server 5500
