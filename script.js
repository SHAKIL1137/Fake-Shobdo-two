const text = {
  en: {
    breakingNews: "KIND WORDS",
    tickerHeadlineOne: "A warm hello helps people feel welcome.",
    tickerHeadlineTwo: "Listening with care makes room for everyone.",
    introTitle: "Moreunderstanding.",
    introText:
      "Language opens doors, not walls. Explore this space in English or Bangla, and feel at home in the words you choose.",
  },
  bn: {
    breakingNews: "ভালো কথার কথা",
    tickerHeadlineOne: "আন্তরিক অভিবাদন সবাইকে আপন করে।",
    tickerHeadlineTwo: "মন দিয়ে শুনলে সবার জন্য জায়গা হয়।",
    introTitle: "আরও বোঝাপড়া।",
    introText:
      "ভাষা দরজা খোলে, দেয়াল তোলে না। বাংলা বা ইংরেজিতে এই জায়গাটি ঘুরে দেখুন, আর আপনার বেছে নেওয়া শব্দে স্বচ্ছন্দ বোধ করুন।",
  },
};

const languageButtons = document.querySelectorAll("[data-language]");
const themeButton = document.querySelector(".theme-toggle");

function setLanguage(language) {
  document.documentElement.lang = language;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = text[language][element.dataset.i18n];
  });

  languageButtons.forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.language === language);
  });

  themeButton.setAttribute("aria-label", language === "bn" ? "থিম বদলান" : "Toggle theme");
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});

themeButton.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  themeButton.querySelector("span").textContent = isDark ? "☀" : "☾";
});

setLanguage("en");