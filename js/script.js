const whatsappNumber = "33600000000";

const cards = document.querySelectorAll(".truck-card");
const selectedTitle = document.getElementById("selectedTitle");
const selectedDesc = document.getElementById("selectedDesc");
const selectedBadge = document.getElementById("selectedBadge");
const selectedImage = document.getElementById("selectedImage");
const vehicleInput = document.getElementById("vehicle");
const priceDisplay = document.getElementById("priceDisplay");
const durationDisplay = document.getElementById("durationDisplay");

const startDate = document.getElementById("startDate");
const startTime = document.getElementById("startTime");
const endDate = document.getElementById("endDate");
const endTime = document.getElementById("endTime");

let selectedVehicle = "3m³";
let selectedBasePrice = 80;

cards.forEach(card => {
  card.addEventListener("click", () => {
    cards.forEach(c => c.classList.remove("active"));
    card.classList.add("active");

    selectedVehicle = card.dataset.vehicle;
    selectedBasePrice = Number(card.dataset.price);

    selectedTitle.textContent = card.dataset.title;
    selectedDesc.textContent = card.dataset.desc;
    selectedBadge.textContent = card.dataset.vehicle;
    selectedImage.src = card.dataset.image;
    vehicleInput.value = card.dataset.vehicle;

    updatePrice();
    document.getElementById("booking").scrollIntoView({behavior:"smooth", block:"start"});
  });
});

[startDate, startTime, endDate, endTime].forEach(el => {
  el.addEventListener("input", updatePrice);
});

function calculateDays(){
  if(!startDate.value || !endDate.value) return 1;
  const start = new Date(startDate.value + "T" + (startTime.value || "00:00"));
  const end = new Date(endDate.value + "T" + (endTime.value || "00:00"));
  const diff = end - start;
  if(isNaN(diff) || diff <= 0) return 1;
  return Math.max(1, Math.ceil(diff / (1000*60*60*24)));
}

function updatePrice(){
  const days = calculateDays();
  const total = selectedBasePrice * days;
  priceDisplay.textContent = total + "€";
  durationDisplay.textContent = (days > 1 ? days + " jours" : "1 jour") + " • " + selectedBasePrice + "€ / jour";
}

function formatDate(dateString){
  if(!dateString) return "";
  const d = new Date(dateString + "T00:00:00");
  return new Intl.DateTimeFormat("fr-FR", {day:"2-digit", month:"2-digit", year:"numeric"}).format(d);
}

document.getElementById("bookingForm").addEventListener("submit", function(e){
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const notes = document.getElementById("notes").value.trim();
  const days = calculateDays();
  const total = selectedBasePrice * days;

  if(!name || !phone || !startDate.value || !startTime.value || !endDate.value || !endTime.value){
    alert("Merci de remplir tous les champs obligatoires.");
    return;
  }

  const message = [
    "Bonjour, je souhaite réserver un véhicule K-MION.",
    "",
    "Véhicule : " + selectedVehicle,
    "Nom : " + name,
    "Téléphone : " + phone,
    "Départ : " + formatDate(startDate.value) + " à " + startTime.value,
    "Retour : " + formatDate(endDate.value) + " à " + endTime.value,
    "Durée estimée : " + (days > 1 ? days + " jours" : "1 jour"),
    "Prix estimé : " + total + "€",
    notes ? "Informations complémentaires : " + notes : ""
  ].filter(Boolean).join("\n");

  window.open("https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message), "_blank");
});

updatePrice();
