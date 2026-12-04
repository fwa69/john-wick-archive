// ------------------ 전역 변수 ------------------ //
const subtitles = [
  "Chapter 1",
  "Chapter 2",
  "Chapter 3",
  "Chapter 4",
  "Chapter 5: Ballerina"
];

const movieData = [
  { id: 1, title: "Chapter 1 (2014)", image: "image/johnwick.jpg", transitionMedia: "video/johnwick1.gif" },
  { id: 2, title: "Chapter 2 (2017)", image: "image/johnwick2.jpg", transitionMedia: "video/johnwick2.gif" },
  { id: 3, title: "Chapter 3 (2019)", image: "image/johnwick3.jpg", transitionMedia: "video/johnwick3.gif" },
  { id: 4, title: "Chapter 4 (2023)", image: "image/johnwick4.jpg", transitionMedia: "video/johnwick4.gif" },
  { id: 5, title: "Ballerina (2025)", image: "image/johnwick5.jpg", transitionMedia: "video/johnwick5.gif" }
];

const contentDivs = document.querySelectorAll('.content');
const topBtn = document.getElementById("top-btn");
const headerElement = document.querySelector('header');
const titleElement = document.querySelector('.Britz');
const body = document.querySelector('body');
const originalTitle = titleElement ? titleElement.innerText : "JohnWick series";

// 뒤로가기(bfcache) 복귀 시 오버레이 잔상 방지
window.addEventListener("pageshow", () => {
  const overlay = document.getElementById("cinematic-overlay");
  if (overlay) {
    overlay.classList.remove("active");
    overlay.style.pointerEvents = "none";
    overlay.innerHTML = "";
  }
});

// ------------------ DOM: 카드 내용 주입 ------------------ //
contentDivs.forEach((div, index) => {
  const title = document.createElement('h3');
  title.innerText = subtitles[index] || `Chapter ${index + 1}`;
  title.className = 'js-title';
  div.appendChild(title);

  const desc = document.createElement('p');
  desc.innerText = "View Details";
  desc.className = 'js-desc';
  div.appendChild(desc);
});

// ------------------ 스크롤 제어 (BOM) ------------------ //
window.onscroll = function () {
  if (!topBtn) return;
  if (window.scrollY > 200) topBtn.style.display = "block";
  else topBtn.style.display = "none";
};

topBtn?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ------------------ 시네마틱 전환 (매번 재생 + 스킵 버튼) ------------------ //
function startCinematicTransition(targetUrl, title, index) {
  const movie = movieData[index];
  const mediaPath = movie?.transitionMedia;

  // GIF 경로가 없으면 즉시 이동
  if (!mediaPath) {
    window.location.href = targetUrl;
    return;
  }

  let overlay = document.getElementById('cinematic-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'cinematic-overlay';
    body.appendChild(overlay);
  }

  let navigated = false;
  const goTarget = () => {
    if (navigated) return;
    navigated = true;
    clearTimeout(timerId);
    window.location.href = targetUrl;
  };

  overlay.innerHTML = `
    <img src="${mediaPath}" alt="${title}" style="
      position:absolute; top:0; left:0;
      width:100%; height:100%;
      object-fit:cover;
      opacity:0.85;
    ">
    <div style="
      position:absolute;
      z-index:20;
      text-align:center;
      top:50%;
      left:50%;
      transform:translate(-50%, -50%);
      color:#d4af37;
      text-shadow:0 0 8px #000;
    ">
      <h2 style="letter-spacing:5px; font-size:3rem;">ACCESSING ARCHIVE...</h2>
      <p style="font-size:1.5rem; margin-top:8px;">${title}</p>
    </div>
    <button id="skip-cinematic-btn" type="button" style="
      position:fixed;
      right:28px;
      bottom:28px;
      z-index:30;
      padding:10px 18px;
      border-radius:6px;
      border:1px solid #d4af37;
      background:rgba(18, 18, 18, 0.85);
      color:#d4af37;
      font-weight:bold;
      letter-spacing:1px;
      cursor:pointer;
    ">SKIP &gt;&gt;</button>
  `;

  overlay.style.pointerEvents = "all";
  overlay.classList.add("active");

  const skipBtn = document.getElementById("skip-cinematic-btn");
  skipBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    goTarget();
  });

  const timerId = setTimeout(goTarget, 4000);
}

// ------------------ 카드 이벤트 ------------------ //
const cards = document.querySelectorAll('.card');

cards.forEach((card, index) => {
  card.addEventListener('mouseenter', () => {
    if (!movieData[index] || !headerElement || !titleElement) return;
    headerElement.style.backgroundImage = `url(${movieData[index].image})`;
    headerElement.style.backgroundSize = 'cover';
    headerElement.style.backgroundPosition = 'center';
    headerElement.style.transition = 'background-image 0.5s ease-in-out';
    headerElement.style.textShadow = '2px 2px 5px #000';
    titleElement.innerText = movieData[index].title + " - PREVIEW";
  });

  card.addEventListener('mouseleave', () => {
    if (!headerElement || !titleElement) return;
    headerElement.style.backgroundImage = 'none';
    headerElement.style.backgroundColor = '#121212';
    titleElement.innerText = originalTitle;
    headerElement.style.textShadow = 'none';
  });

  card.addEventListener('click', (event) => {
    event.preventDefault();
    const targetUrl = card.href;
    const cardTitle = card.querySelector('.js-title')?.innerText || movieData[index]?.title || "";
    startCinematicTransition(targetUrl, cardTitle, index);
  });
});