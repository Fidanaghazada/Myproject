const feelingInput = document.getElementById("feelingInput");
const plantButton = document.getElementById("plantButton");
const shareButton = document.getElementById("shareButton");
const plantsContainer = document.getElementById("plants");
const feelingsList = document.getElementById("feelingsList");
const feelingSelect = document.getElementById("feelingSelect");
const plantCount = document.getElementById("plantCount");
const feelingCount = document.getElementById("feelingCount");
const medCount = document.getElementById("medCount");
const medCircle = document.getElementById("meditationCircle");
const medText = document.getElementById("meditationText");
const startMed = document.getElementById("startMeditation");
const currentFeeling = document.getElementById("currentFeeling");

let feelings = JSON.parse(localStorage.getItem("feelings")) || [];
let totalPlants = parseInt(localStorage.getItem("plantCount")) || 0;
let meditationTimes = parseInt(localStorage.getItem("medCount")) || 0;

const moodData = {
  xoşbəxt: { emoji: "🌸", desc: "Gül açan çiçək", anim: "grow" },
  hüzünlü: { emoji: "🌧️", desc: "Bulud və yağış", anim: "fall" },
  sakit: { emoji: "🌿", desc: "Yaşıl yarpaq", anim: "grow" },
  ümidli: { emoji: "🍀", desc: "Dördyarpaq yonca", anim: "grow" },
  sevincli: { emoji: "🌻", desc: "Günəbaxan", anim: "grow" },
  düşüncəli: { emoji: "🌾", desc: "Qızılı buğda", anim: "grow" },
  dərin: { emoji: "🍃", desc: "Küləkli yarpaq", anim: "grow" },
};

function updateStats() {
  feelingCount.textContent = feelings.length;
  plantCount.textContent = totalPlants;
  medCount.textContent = meditationTimes;
}

function renderFeelings() {
  feelingsList.innerHTML = "";
  feelings.forEach((msg) => {
    const li = document.createElement("li");
    li.textContent = msg;
    feelingsList.appendChild(li);
  });
}

function plantFeeling() {
  const text = feelingInput.value.trim();
  const selectedMood = feelingSelect.value;

  if (!text) return alert("Zəhmət olmasa hissini yaz 🌱");
  if (!selectedMood) return alert("Əvvəl hissini seç 🌸");

  const { emoji, desc, anim } = moodData[selectedMood];
  currentFeeling.innerHTML = `Sənin hissin: ${emoji} <b>${selectedMood}</b> — ${desc}`;

  const plant = document.createElement("div");
  plant.classList.add("plant", anim);
  plant.textContent = emoji;

  // Hüzünlü olan yuxarıdan düşsün, digərləri yerdən çıxsın
  if (selectedMood === "hüzünlü") {
    plant.style.top = Math.random() * 20 + "%";
  } else {
    plant.style.bottom = Math.random() * 30 + "%";
  }
  plant.style.left = Math.random() * 90 + "%";

  plantsContainer.appendChild(plant);

  feelings.push(`${emoji} ${selectedMood}: ${text}`);
  totalPlants++;
  localStorage.setItem("feelings", JSON.stringify(feelings));
  localStorage.setItem("plantCount", totalPlants);

  feelingInput.value = "";
  renderFeelings();
  updateStats();
}

function shareFeelings() {
  if (!feelings.length) return alert("Paylaşmaq üçün heç nə yoxdur 🌱");
  const text = feelings.join("\n");
  navigator.clipboard.writeText(`🌿 Mənim hisslərim:\n${text}`);
  alert("Hisslərin kopyalandı! 🌿");
}

function startMeditation() {
  meditationTimes++;
  localStorage.setItem("medCount", meditationTimes);
  updateStats();

  medCircle.style.animation = "breathe 3s infinite";
  const phases = ["Nəfəs al...", "Saxla...", "Ver..."];
  let i = 0;
  medText.textContent = phases[i];
  const interval = setInterval(() => {
    i = (i + 1) % phases.length;
    medText.textContent = phases[i];
  }, 3000);

  setTimeout(() => {
    clearInterval(interval);
    medCircle.style.animation = "none";
    medText.textContent = "Bitdi 🌿";
  }, 15000);
}

plantButton.addEventListener("click", plantFeeling);
shareButton.addEventListener("click", shareFeelings);
startMed.addEventListener("click", startMeditation);

renderFeelings();
updateStats();
 // Hissləri sıfırlamaq üçün
function resetGarden() {
  if (confirm("Bütün hisslər və bitkilər silinsin? 🌿")) {
    localStorage.clear();
    location.reload();
  }
}

const resetBtn = document.createElement("button");
resetBtn.textContent = "🧹 Sıfırla";
resetBtn.style.background = "#d32f2f";
resetBtn.style.width = "100%";
resetBtn.style.marginTop = "10px";
resetBtn.addEventListener("click", resetGarden);
document.getElementById("sidebar").appendChild(resetBtn);
