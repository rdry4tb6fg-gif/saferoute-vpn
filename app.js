const server = document.getElementById("server");
const connectBtn = document.getElementById("connectBtn");
const status = document.getElementById("status");
const hint = document.getElementById("hint");
const statusSmall = document.getElementById("statusSmall");
const serverName = document.getElementById("serverName");
const serverCity = document.getElementById("serverCity");
const buttonText = document.getElementById("buttonText");
const buttonIcon = document.getElementById("buttonIcon");
const dialog = document.getElementById("infoDialog");
let connected = false;

function updateServer() {
  const [, country, city] = server.value.split("|");
  serverName.textContent = country;
  serverCity.textContent = city;
}
server.addEventListener("change", updateServer);

connectBtn.addEventListener("click", () => {
  connected = !connected;
  document.body.classList.toggle("connected", connected);
  status.textContent = connected ? "Демонстрация активна" : "Вы не подключены";
  hint.textContent = connected
    ? "Интерфейс показывает активное состояние"
    : "Выберите локацию и запустите демонстрацию";
  statusSmall.textContent = connected ? "Тестовый статус включён" : "Соединение отсутствует";
  buttonText.textContent = connected ? "Отключить" : "Подключить";
  buttonIcon.textContent = connected ? "⏻" : "▣";
  server.disabled = connected;
});
document.getElementById("infoBtn").addEventListener("click", () => dialog.showModal());
document.getElementById("closeDialog").addEventListener("click", () => dialog.close());

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
