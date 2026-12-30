
// ==============================
// ПЕРЕКЛЮЧЕНИЕ ТЕМЫ
// ==============================

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("workshopTheme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
    themeToggle.textContent = "☀️ Светлая тема";
}

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-theme");

    const isDark = document.body.classList.contains("dark-theme");

    themeToggle.textContent = isDark
        ? "☀️ Светлая тема"
        : "🌙 Тёмная тема";

    localStorage.setItem("workshopTheme", isDark ? "dark" : "light");
});


// ==============================
// МУЗЫКАЛЬНЫЙ ПРОИГРЫВАТЕЛЬ
// ==============================

const musicToggle = document.getElementById("musicToggle");
const backgroundMusic = document.getElementById("backgroundMusic");
const volumeSlider = document.getElementById("volumeSlider");
const volumeValue = document.getElementById("volumeValue");

const musicControl = document.querySelector(".music-control");
const volumePanel = document.querySelector(".volume-panel");

let targetVolume = 0.10;
let fadeInterval = null;
let volumePanelTimer = null;
let userHasInteracted = false;

backgroundMusic.volume = 0;
volumeSlider.value = 10;
volumeValue.textContent = "10%";


// Обновление значка музыки

function updateMusicIcon() {
    musicToggle.textContent = backgroundMusic.paused ? "🔇" : "🔊";

    musicToggle.setAttribute(
        "aria-label",
        backgroundMusic.paused ? "Включить музыку" : "Выключить музыку"
    );
}


// Плавное изменение громкости

function fadeVolume(target, callback) {
    clearInterval(fadeInterval);

    fadeInterval = setInterval(() => {
        const difference = target - backgroundMusic.volume;

        if (Math.abs(difference) < 0.01) {
            backgroundMusic.volume = target;
            clearInterval(fadeInterval);

            if (callback) callback();
            return;
        }

        backgroundMusic.volume += difference * 0.15;

    }, 50);
}


// Запуск музыки

function startMusic() {
    if (!backgroundMusic.paused) return;

    backgroundMusic.volume = 0;

    backgroundMusic.play()
        .then(() => {
            updateMusicIcon();
            fadeVolume(targetVolume);
        })
        .catch(error => {
            console.log("Браузер заблокировал запуск музыки:", error);
            updateMusicIcon();
        });
}


// Автоматическая попытка запуска

window.addEventListener("load", () => {
    startMusic();
});


// Запуск после первого взаимодействия с сайтом

function firstInteraction(event) {
    if (userHasInteracted) return;

    userHasInteracted = true;

    // Если нажали на кнопку музыки,
    // не запускаем музыку повторно через этот обработчик


    if (backgroundMusic.paused) {
        startMusic();
    }

document.addEventListener("pointerdown", firstInteraction, true);
document.removeEventListener("keydown", firstInteraction);
}

// Кнопка включения и выключения музыки

musicToggle.addEventListener("click", () => {

    if (backgroundMusic.paused) {
        startMusic();
    } else {
        fadeVolume(0, () => {
            backgroundMusic.pause();
            updateMusicIcon();
        });
    }

});


// Регулировка громкости

volumeSlider.addEventListener("input", () => {

    targetVolume = volumeSlider.value / 100;
    volumeValue.textContent = volumeSlider.value + "%";

    if (!backgroundMusic.paused) {
        fadeVolume(targetVolume);
    }

});


// Панель громкости

function showVolumePanel() {
    clearTimeout(volumePanelTimer);

    volumePanel.classList.add("volume-visible");

    volumePanelTimer = setTimeout(() => {
        volumePanel.classList.remove("volume-visible");
    }, 1250);
}

musicControl.addEventListener("mouseenter", showVolumePanel);
musicToggle.addEventListener("click", showVolumePanel);
volumeSlider.addEventListener("input", showVolumePanel);


// Начальное состояние значка

updateMusicIcon();
