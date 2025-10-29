const saveNameBtn = document.getElementById("saveName");
const gardenName = document.getElementById("gardenName");
const usernameInput = document.getElementById("username");
const plantBtn = document.getElementById("plantBtn");
const garden = document.getElementById("garden");
const messageList = document.getElementById("messageList");
const birdSound = document.getElementById("birdSound");

// Bağ adı
saveNameBtn.addEventListener("click", () => {
  const name = usernameInput.value.trim();
  if(!name){ alert("Zəhmət olmasa adını yaz 💚"); return; }
  gardenName.textContent = `${name}'ın Bağı 🌿`;
  gardenName.classList.remove("hidden");
  document.querySelector(".header").style.display = "none";
});

// Bitki əkilməsi
plantBtn.addEventListener("click", () => {
  const feeling = document.getElementById("feeling").value;
  const message = document.getElementById("message").value.trim();
  if(!message){ alert("Hissini yazmadan bitki əkə bilməzsən 🌱"); return; }

  const plants = { "sevincli":"🌻", "hüzünlü":"🌧️", "təəssüf":"🍂", "həyəcanlı":"🌸" };
  const plant = document.createElement("div");
  plant.classList.add("plant");
  plant.style.left = Math.random()*90 + "%";

  // Başlanğıc ölçü
  let currentSize = Math.random()*40 + 30;
  plant.style.fontSize = currentSize + "px";
  plant.textContent = plants[feeling];

  const buttonsDiv = document.createElement("div");
  buttonsDiv.classList.add("plant-buttons");
  const waterBtn = document.createElement("button"); waterBtn.textContent="💧 Sula";
  const removeBtn = document.createElement("button"); removeBtn.textContent="❌ Sil";
  buttonsDiv.appendChild(waterBtn); buttonsDiv.appendChild(removeBtn);
  plant.appendChild(buttonsDiv);
  garden.appendChild(plant);

  // Tarixi əlavə et
  const now = new Date();
  const timeStr = now.toLocaleString();
  const li = document.createElement("li");
  li.classList.add("messageItem");
  li.innerHTML = `<span>${plants[feeling]} ${message}</span> <span class="messageTime">${timeStr}</span>`;
  messageList.appendChild(li);

  // Sula effekti: hər klikdə bir az böyüsün
  waterBtn.addEventListener("click", ()=>{
    currentSize *= 1.1; // 10% böyüyür
    plant.style.fontSize = currentSize + "px";
    birdSound.currentTime = 0; birdSound.play(); // quş səsləri
    createWaterDrop(plant);
  });

  // Sil effekti
  removeBtn.addEventListener("click", ()=>{
    plant.style.transition="opacity 0.6s, transform 0.6s";
    plant.style.opacity="0"; plant.style.transform="scale(0)";
    setTimeout(()=>{ garden.removeChild(plant); messageList.removeChild(li); },600);
  });

  document.getElementById("message").value="";
});

// Su damlası effekti
function createWaterDrop(plant){
  const drop = document.createElement("div");
  drop.classList.add("water-drop");
  drop.textContent="💧";
  drop.style.left = Math.random()*30 + "%";
  drop.style.bottom = "40px";
  plant.appendChild(drop);
  setTimeout(()=>{ drop.remove(); },1000);
}