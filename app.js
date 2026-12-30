const tg = window.Telegram?.WebApp;

if (tg) {
  tg.ready();
  tg.expand();
  const user = tg.initDataUnsafe?.user;
  if (user?.first_name) {
    document.getElementById("greeting").textContent = `Привет, ${user.first_name}!`;
  }
}

document.getElementById("mainButton").addEventListener("click", () => {
  const message = tg
    ? "Mini App открыто внутри Telegram. Связь с Telegram WebApp API работает."
    : "Сейчас страница открыта в обычном браузере. После публикации открой её через Telegram-бота.";
  document.getElementById("result").textContent = message;
  document.getElementById("status").textContent = "Проверка выполнена";
  if (tg) tg.HapticFeedback?.impactOccurred("light");
});
