const defaultConfig = window.COUNTDOWN_CONFIG || {};
const storageKey = "countdown-26-giugno-config";

const elements = {
  title: document.querySelector("#title"),
  subtitle: document.querySelector("#subtitle"),
  dateLabel: document.querySelector("#dateLabel"),
  days: document.querySelector("#days"),
  hours: document.querySelector("#hours"),
  minutes: document.querySelector("#minutes"),
  seconds: document.querySelector("#seconds"),
  progressFill: document.querySelector("#progressFill"),
  progressLabel: document.querySelector("#progressLabel"),
  settingsButton: document.querySelector("#settingsButton"),
  settingsDialog: document.querySelector("#settingsDialog"),
  settingsForm: document.querySelector("#settingsForm"),
  titleInput: document.querySelector("#titleInput"),
  subtitleInput: document.querySelector("#subtitleInput"),
  dateInput: document.querySelector("#dateInput"),
  timeInput: document.querySelector("#timeInput"),
  resetButton: document.querySelector("#resetButton")
};

let config = loadConfig();

function loadConfig() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return { ...defaultConfig, ...saved };
  } catch {
    return { ...defaultConfig };
  }
}

function saveConfig(nextConfig) {
  config = nextConfig;
  localStorage.setItem(storageKey, JSON.stringify(nextConfig));
  applyConfig();
  updateCountdown();
}

function resetConfig() {
  localStorage.removeItem(storageKey);
  config = { ...defaultConfig };
  fillSettings();
  applyConfig();
  updateCountdown();
}

function targetDate() {
  const date = config.targetDate || defaultConfig.targetDate;
  const time = config.targetTime || "00:00";
  return new Date(`${date}T${time}:00`);
}

function applyConfig() {
  const target = targetDate();
  const formatter = new Intl.DateTimeFormat(config.locale || "it-IT", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  elements.title.textContent = config.title || defaultConfig.title || "Countdown";
  elements.subtitle.textContent = config.subtitle || "";
  elements.dateLabel.textContent = formatter.format(target);
  document.title = elements.title.textContent;
}

function fillSettings() {
  elements.titleInput.value = config.title || "";
  elements.subtitleInput.value = config.subtitle || "";
  elements.dateInput.value = config.targetDate || "";
  elements.timeInput.value = config.targetTime || "00:00";
}

function updateCountdown() {
  const target = targetDate();
  const now = new Date();
  const total = target.getTime() - now.getTime();
  const remaining = Math.max(0, total);

  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  elements.days.textContent = String(days);
  elements.hours.textContent = pad(hours);
  elements.minutes.textContent = pad(minutes);
  elements.seconds.textContent = pad(seconds);

  const start = new Date(now.getFullYear(), 0, 1).getTime();
  const end = target.getTime();
  const span = Math.max(1, end - start);
  const progress = Math.min(100, Math.max(0, ((now.getTime() - start) / span) * 100));
  elements.progressFill.style.width = `${progress}%`;

  elements.progressLabel.textContent = remaining === 0 ? "È arrivato il giorno" : `${formatTarget(target)} alle ${pad(target.getHours())}:${pad(target.getMinutes())}`;
}

function pad(value) {
  return String(value).padStart(2, "0");
}

function formatTarget(date) {
  return new Intl.DateTimeFormat(config.locale || "it-IT", {
    weekday: "long",
    day: "numeric",
    month: "long"
  }).format(date);
}

elements.settingsButton.addEventListener("click", () => {
  fillSettings();
  elements.settingsDialog.showModal();
});

elements.settingsForm.addEventListener("submit", (event) => {
  if (event.submitter?.value === "cancel") {
    return;
  }

  event.preventDefault();
  saveConfig({
    ...config,
    title: elements.titleInput.value.trim() || defaultConfig.title,
    subtitle: elements.subtitleInput.value.trim(),
    targetDate: elements.dateInput.value || defaultConfig.targetDate,
    targetTime: elements.timeInput.value || "00:00"
  });
  elements.settingsDialog.close();
});

elements.resetButton.addEventListener("click", resetConfig);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

applyConfig();
updateCountdown();
setInterval(updateCountdown, 1000);
