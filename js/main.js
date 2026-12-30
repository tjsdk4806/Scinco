const header = document.querySelector(".header");
const gnb = document.querySelector(".gnb");

console.log(gnb);
// GNB 마우스 올리면 헤더 확장
gnb.addEventListener("mouseenter", () => {
  header.classList.add("active");
});

// GNB에서 마우스 나가면 헤더 축소
gnb.addEventListener("mouseleave", () => {
  header.classList.remove("active");
});

// 스크롤 시 헤더 상태 변경
window.addEventListener("scroll", () => {
  if (window.scrollY > 0) {
    header.classList.add("on");
  } else {
    header.classList.remove("on");
  }
});

// 언어 메뉴 클릭 이벤트
const btnLanguage = document.querySelector(".btn-language");
const language = document.querySelector(".language");

btnLanguage.addEventListener("click", () => {
  language.classList.toggle("on");
});
