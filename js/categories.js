document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");
  const startBtn = document.getElementById("startBtn");
  const counter = document.getElementById("counter");
  const errorMsg = document.getElementById("errorMsg"); // للأخطاء الخاصة بالفئات
  const formError = document.getElementById("formError"); // للأخطاء العامة

  const gameNameEl = document.getElementById("gameName");
  const teamAEl = document.getElementById("teamAName");
  const teamBEl = document.getElementById("teamBName");

  let selected = [];

  function showError(message) {
    formError.textContent = message;
    formError.classList.remove("hidden");
    formError.classList.add("animate-bounce");
    setTimeout(() => formError.classList.remove("animate-bounce"), 600);
  }

  function clearError() {
    formError.textContent = "";
    formError.classList.add("hidden");
  }

  function getLabel(card) {
    const labelEl = card.querySelector(".flex-1") || card;
    return labelEl.textContent.trim();
  }

  function getImage(card) {
    const img = card.querySelector("img");
    return img ? img.getAttribute("src") : null;
  }

  function updateUI() {
    counter.textContent = `اخترت ${selected.length} من 6`;
    errorMsg.classList.add("hidden");
    clearError();
  }

  // التعامل مع اختيار الفئات
  cards.forEach(card => {
    card.addEventListener("click", () => {
      const id = card.dataset.id;

      if (card.classList.contains("card-selected")) {
        card.classList.remove("card-selected");
        selected = selected.filter(c => c.id !== id);
      } else {
        if (selected.length < 6) {
          card.classList.add("card-selected");
          selected.push({
            id,
            label: getLabel(card),
            image: getImage(card)
          });
        } else {
          errorMsg.textContent = "يمكنك اختيار 6 فئات فقط!";
          errorMsg.classList.remove("hidden");
          errorMsg.classList.add("animate-bounce");
          setTimeout(() => errorMsg.classList.remove("animate-bounce"), 600);
          return;
        }
      }
      updateUI();
    });
  });

  // عند الضغط على زر بدء اللعبة
  startBtn.addEventListener("click", () => {
    clearError();

    if (selected.length !== 6) {
      showError("يجب اختيار 6 فئات أولاً!");
      return;
    }
    if (
      gameNameEl.value.trim().length < 2 ||
      teamAEl.value.trim().length < 2 ||
      teamBEl.value.trim().length < 2
    ) {
      showError("رجاءً أدخل اسم اللعبة واسم الفريقين.");
      return;
    }

    // حفظ البيانات
    localStorage.setItem("selectedCategories", JSON.stringify(selected));
    localStorage.setItem("gameTitle", gameNameEl.value.trim());
    localStorage.setItem("teamAName", teamAEl.value.trim());
    localStorage.setItem("teamBName", teamBEl.value.trim());

    localStorage.setItem("teamAScore", 0);
    localStorage.setItem("teamBScore", 0);

    window.location.href = "game.html";
  });

  updateUI();
});
