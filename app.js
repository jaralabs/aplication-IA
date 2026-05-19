const phone = document.querySelector("#phone");
const splash = document.querySelector("#splashScreen");
const loginForm = document.querySelector("#loginForm");
const contentScroll = document.querySelector("#contentScroll");
const screenTitle = document.querySelector("#screenTitle");
const screenEyebrow = document.querySelector("#screenEyebrow");
const toast = document.querySelector("#toast");

const titles = {
  home: ["Inicio", "Centro de control"],
  reports: ["Reportes", "Inspección ambiental"],
  families: ["Familias", "Seguimiento familiar"],
  education: ["Educación", "Biblioteca offline"],
  profile: ["Perfil", "Configuración"],
  visit: ["Nueva visita", "Flujo asistido"],
  map: ["Mapa de riesgo", "Sectores críticos"],
  analytics: ["Dashboard analítico", "Indicadores sanitarios"],
};

let currentStep = 1;
let toastTimer;

const vibrate = (duration = 12) => {
  if ("vibrate" in navigator) {
    navigator.vibrate(duration);
  }
};

const showToast = (message) => {
  clearTimeout(toastTimer);
  toast.querySelector("span").textContent = message;
  toast.classList.add("is-visible");
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2300);
};

const enterApp = (offline = false) => {
  phone.classList.add("is-authenticated");
  openScreen("home");
  showToast(offline ? "Modo offline activado" : "Sesión iniciada");
};

const setActiveTab = (screenName) => {
  const tabMap = {
    home: "home",
    reports: "reports",
    map: "reports",
    analytics: "home",
    visit: "families",
    families: "families",
    education: "education",
    profile: "profile",
  };

  document.querySelectorAll("[data-tab]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.tab === tabMap[screenName]);
  });
};

function openScreen(screenName) {
  const screen = document.querySelector(`[data-screen="${screenName}"]`);
  if (!screen) return;

  document.querySelectorAll("[data-screen]").forEach((item) => item.classList.remove("is-current"));
  screen.classList.add("is-current");

  const [title, eyebrow] = titles[screenName] || titles.home;
  screenTitle.textContent = title;
  screenEyebrow.textContent = eyebrow;
  setActiveTab(screenName);
  contentScroll.scrollTo({ top: 0, behavior: "smooth" });
  vibrate(8);
}

const updateVisitStep = () => {
  document.querySelectorAll(".visit-step").forEach((step) => {
    step.classList.toggle("is-active", Number(step.dataset.step) === currentStep);
  });

  document.querySelectorAll(".stepper span").forEach((item, index) => {
    item.classList.toggle("is-active", index + 1 <= currentStep);
  });

  document.querySelector("#prevStep").disabled = currentStep === 1;
  document.querySelector("#nextStep").textContent = currentStep === 4 ? "Guardar visita" : "Continuar";
};

const updateRisk = () => {
  const values = [...document.querySelectorAll("[data-risk-input]")].map((input) => Number(input.value));
  const average = values.reduce((sum, value) => sum + value, 0) / values.length;
  const meterNeedle = document.querySelector("#riskMeter span");
  const riskLabel = document.querySelector("#riskLabel");
  const riskDescription = document.querySelector("#riskDescription");
  const rotation = -58 + average * 11.6;

  meterNeedle.style.transform = `translateX(-50%) rotate(${rotation}deg)`;

  if (average >= 7) {
    riskLabel.textContent = "Riesgo alto";
    riskDescription.textContent = "Priorizar brigada, hidratación segura y reporte ambiental inmediato.";
  } else if (average >= 4) {
    riskLabel.textContent = "Riesgo medio";
    riskDescription.textContent = "Requiere seguimiento en 72 horas y verificación de fuente hídrica.";
  } else {
    riskLabel.textContent = "Riesgo bajo";
    riskDescription.textContent = "Mantener educación preventiva y control en próxima ronda comunitaria.";
  }
};

const updateDateTime = () => {
  const now = new Date();
  const date = new Intl.DateTimeFormat("es-CO", { day: "2-digit", month: "short" }).format(now);
  const time = new Intl.DateTimeFormat("es-CO", { hour: "2-digit", minute: "2-digit" }).format(now);
  document.querySelector("#autoDate").textContent = date;
  document.querySelector("#autoTime").textContent = time;
};

setTimeout(() => {
  splash.classList.remove("is-visible");
}, 1450);

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  enterApp(false);
});

document.querySelectorAll("[data-enter-app]").forEach((button) => {
  button.addEventListener("click", () => enterApp(button.hasAttribute("data-offline")));
});

document.querySelectorAll("[data-tab]").forEach((button) => {
  button.addEventListener("click", () => openScreen(button.dataset.tab));
});

document.querySelectorAll("[data-open-screen]").forEach((button) => {
  button.addEventListener("click", () => openScreen(button.dataset.openScreen));
});

document.querySelector("#syncButton").addEventListener("click", () => {
  showToast("Sincronización programada al recuperar señal");
});

document.querySelector("#logoutButton").addEventListener("click", () => {
  phone.classList.remove("is-authenticated");
  showToast("Sesión cerrada");
});

document.querySelector("#prevStep").addEventListener("click", () => {
  currentStep = Math.max(1, currentStep - 1);
  updateVisitStep();
  vibrate(8);
});

document.querySelector("#nextStep").addEventListener("click", () => {
  if (currentStep === 4) {
    showToast("Visita guardada offline");
    openScreen("families");
    currentStep = 1;
    updateVisitStep();
    return;
  }

  currentStep += 1;
  updateVisitStep();
  if (currentStep === 4) updateRisk();
  vibrate(10);
});

document.querySelectorAll("[data-risk-input]").forEach((input) => {
  const valueLabel = input.parentElement.querySelector("strong");

  input.addEventListener("input", () => {
    valueLabel.textContent = `${input.value}/10`;
    updateRisk();
  });
});

document.querySelectorAll(".scale-option").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".scale-option").forEach((item) => item.classList.remove("is-selected"));
    button.classList.add("is-selected");
    vibrate(8);
  });
});

document.querySelectorAll(".quick-notes button").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("is-selected");
    button.style.background = button.classList.contains("is-selected") ? "var(--green-soft)" : "var(--blue-soft)";
    button.style.color = button.classList.contains("is-selected") ? "var(--green-strong)" : "var(--blue)";
    vibrate(8);
  });
});

document.querySelectorAll("[data-report-panel]").forEach((button) => {
  button.addEventListener("click", () => {
    const panelName = button.dataset.reportPanel;
    document.querySelectorAll("[data-report-panel]").forEach((item) => item.classList.remove("is-selected"));
    document.querySelectorAll("[data-panel]").forEach((panel) => panel.classList.remove("is-active"));
    button.classList.add("is-selected");
    document.querySelector(`[data-panel="${panelName}"]`).classList.add("is-active");
    vibrate(8);
  });
});

document.querySelectorAll(".type-card").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".type-card").forEach((item) => item.classList.remove("is-selected"));
    button.classList.add("is-selected");
    vibrate(8);
  });
});

document.querySelector(".capture-button").addEventListener("click", () => {
  showToast("Evidencia capturada con GPS pendiente");
});

document.querySelector("#environmentRisk").addEventListener("input", (event) => {
  document.querySelector("#environmentRiskValue").textContent = `${event.target.value}/5`;
});

document.querySelector("#saveReport").addEventListener("click", () => {
  showToast("Reporte ambiental guardado offline");
});

document.querySelector("#largeTextToggle").addEventListener("change", (event) => {
  phone.classList.toggle("large-text", event.target.checked);
  showToast(event.target.checked ? "Texto grande activado" : "Texto estándar activado");
});

document.querySelectorAll(".filter-chip, .map-pin, .icon-button, .quick-action").forEach((item) => {
  item.addEventListener("click", () => vibrate(6));
});

updateDateTime();
updateVisitStep();
updateRisk();

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.register("service-worker.js").catch(() => {
    /* Offline still works as a static prototype without registration. */
  });
}
