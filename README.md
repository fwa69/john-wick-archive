# John Wick Series Archive (Movies Web Project)

영화 **〈존 윅(John Wick)〉 시리즈(Chapter 1 ~ 4)**의 세계관, 작품별 개요 및 흥행 정보, 주요 등장인물 프로필을 소개하고 관람객 리뷰와 AI 클린봇 기능을 제공하는 풀스택 웹 프로젝트입니다.

---

## 💡 주요 기능 및 구성
* **시리즈별 아카이브 (`johnwick1.html` ~ `johnwick4.html`):** 각 챕터별 이미지 슬라이더, 영화 개요 및 줄거리, 국내 흥행 기록, 주요 등장인물 카드 그리드를 제공합니다.
* **시네마틱 페이지 전환 (`script.js`):** 메인 화면(`index.html`)에서 각 챕터 카드를 클릭하면 GIF 기반 시네마틱 오버레이(`ACCESSING ARCHIVE...`) 전환 연출 후 해당 페이지로 이동합니다.
* **등장인물 상세 프로필 (24개 캐릭터 페이지):** 존 윅, 윈스턴, 카론, 케인, 아키라, 그라몽 후작, 산티노 등 시리즈 주요 인물별 명대사(영문/국문), 소속·직업·관계·생존 여부, 상세 배경 설명 및 스틸컷을 제공합니다.
* **콘티넨탈 멤버십 & AI 클린봇 리뷰 (`React` + `TensorFlow.js` + `Backend`):**
  * 회원가입(`signup.html`) 및 로그인(`login.html`) UI 제공
  * React 기반 리뷰 게시판(`/api/reviews`) 연동 및 **TensorFlow.js Toxicity 모델**을 활용한 실시간 악플·비속어 사전 차단 기능 구현
* **CI/CD 및 배포 환경:** GitHub Actions(`docker-ci.yml`) 기반 Docker 빌드 파이프라인 및 GitHub Pages 배포 구성

---

## 🛠️ 기술 스택
* **Frontend:** HTML5, CSS3, Vanilla JavaScript, React 18 (CDN/Babel), TensorFlow.js (`@tensorflow-models/toxicity`)
* **Backend:** Node.js / Express 스타일 MVC 구조 (`models`, `controllers`, `routes`), MongoDB 연동 (`User`, `Project`, `Review` 모델)
* **DevOps & Deploy:** Docker, GitHub Actions CI/CD, GitHub Pages

---

## 📁 프로젝트 폴더 구조
```text
├── .github/workflows/
│   └── docker-ci.yml         # Docker 빌드 자동화 워크플로우
├── backend/
│   ├── models/               # 데이터 스키마 (User.js, Project.js, Review.js)
│   ├── controllers/          # 비즈니스 로직 처리 컨트롤러
│   └── routes/               # API 라우팅 정의
├── frontend/
│   ├── index.html            # 메인 아카이브 진입 및 React·AI 리뷰 시스템 페이지
│   ├── johnwick1~4.html      # 시리즈 챕터 1~4 작품 소개 및 인물 카드 페이지
│   ├── JohnWick.html 등      # 주요 등장인물 24인 개별 상세 프로필 페이지
│   ├── login.html / signup.html # 콘티넨탈 테마 로그인·회원가입 페이지
│   ├── script.js             # 카드 호버 미리보기 및 시네마틱 GIF 전환 로직
│   ├── style.css / style1.css / style2.css # 메인·챕터·인물 페이지 전용 스타일시트
│   ├── Card1~4/              # 챕터별 슬라이더 및 인물 카드 썸네일 이미지
│   ├── JohnWick/             # 등장인물별 상세 스틸컷 폴더 (24개 인물)
│   ├── image/                # 메인 챕터 대표 이미지
│   └── video/ & gif/         # 시네마틱 전환용 GIF 리소스
└── CNAME                     # 커스텀 도메인 설정
