// 1. Перевірка Email (для Index.html)
function checkEmail() {
  let email = document.querySelector("#emailField").value;
  if (!email.includes("@")) alert("no symbol @");
  else if (!email.includes(".")) alert("no symbol .");
  else alert("Everything is fine!");
}

// 2. Бургер-меню
document.addEventListener("DOMContentLoaded", () => {
  const burger = document.getElementById("burger");
  const navList = document.querySelector("header nav ul");

  if (burger && navList) {
    burger.addEventListener("click", () => {
      navList.classList.toggle("show");
      // Опціонально: анімація самого бургера (перетворення на хрестик)
      burger.classList.toggle("open");
    });
  }
});

// 3. Анімація при скролі (Reveal)
function reveal() {
  var reveals = document.querySelectorAll(".reveal");
  for (var i = 0; i < reveals.length; i++) {
    var windowHeight = window.innerHeight;
    var elementTop = reveals[i].getBoundingClientRect().top;
    var elementVisible = 150;

    if (elementTop < windowHeight - elementVisible) {
      reveals[i].classList.add("active");
    }
  }
}

window.addEventListener("scroll", reveal);
// Викликаємо один раз при завантаженні, щоб блоки, які вже в зоні видимості, з'явилися
reveal();
