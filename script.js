// 50 Languages "Mothers of Creation"
const languages = [
    "Mothers of Creation", "Mères de la Création", "Madres de la Creación", 
    "Mütter der Schöpfung", "Madri della Creazione", "Yaratılışın Anneleri",
    "创造之母", "Матери Творения", "أمّهات الخلق", "Matki Stworzenia"
    // ... Add up to 50 languages here
];

const services = [
    { title: "Cleaning", desc: "Providing a sanitary and peaceful environment so mothers can focus on their brilliance." },
    { title: "Cooking", desc: "Nutritional excellence and home-cooked meals prepared with gentle knowing care." },
    { title: "Socializing", desc: "Building community bonds to ensure no mother ever walks her journey alone." },
    { title: "Travel & Transit", desc: "Safe, dignified passage for mothers across the city and beyond." },
    { title: "Gift Cards", desc: "Empowering mothers with the resources to choose their own path of joy." },
    { title: "Laundry", desc: "Removing the burden of daily chores to provide time for rest and creativity." },
    { title: "Learning", desc: "Educational workshops and resource gathering for the evolution of the soul." }
];

// Rotate Languages
let langIndex = 0;
const langDisplay = document.getElementById('language-display');

setInterval(() => {
    langIndex = (langIndex + 1) % languages.length;
    langDisplay.style.opacity = 0;
    setTimeout(() => {
        langDisplay.innerText = languages[langIndex];
        langDisplay.style.opacity = 1;
    }, 400);
}, 3000);

// Populate Services
const scrollWidget = document.getElementById('serviceScroll');
services.forEach(service => {
    let card = document.createElement('div');
    card.className = 'service-card';
    card.innerText = service.title;
    card.onclick = () => openModal(service);
    scrollWidget.appendChild(card);
});

// Modal Logic
const modal = document.getElementById("modal");
function openModal(service) {
    document.getElementById("modal-title").innerText = service.title;
    document.getElementById("modal-text").innerText = service.desc;
    modal.style.display = "block";
}

document.querySelector(".close-button").onclick = () => modal.style.display = "none";