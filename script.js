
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

let targetVolume = 0.10;
let fadeInterval = null;

backgroundMusic.volume = 0;
volumeSlider.value = 10;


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


// Включение и выключение музыки

musicToggle.addEventListener("click", function () {

    if (backgroundMusic.paused) {

        backgroundMusic.volume = 0;

        backgroundMusic.play()
            .then(() => {
                updateMusicIcon();
                fadeVolume(targetVolume);
            })
            .catch(error => {
                console.error("Ошибка воспроизведения:", error);
            });

    } else {

        fadeVolume(0, () => {
            backgroundMusic.pause();
            updateMusicIcon();
        });

    }
});


// Регулировка громкости

volumeSlider.addEventListener("input", function () {

    targetVolume = volumeSlider.value / 100;

    volumeValue.textContent = volumeSlider.value + "%";

    if (!backgroundMusic.paused) {
        fadeVolume(targetVolume);
    }

});


// Попытка автоматического запуска музыки

backgroundMusic.volume = 0;

backgroundMusic.play()
    .then(() => {
        updateMusicIcon();
        fadeVolume(targetVolume);
    })
    .catch(() => {
        updateMusicIcon();
    });


// ==============================
// ПАНЕЛЬ ГРОМКОСТИ
// ==============================

const musicControl = document.querySelector(".music-control");
const volumePanel = document.querySelector(".volume-panel");

let volumePanelTimer;


function showVolumePanel() {

    clearTimeout(volumePanelTimer);

    volumePanel.classList.add("volume-visible");

    volumePanelTimer = setTimeout(() => {
        volumePanel.classList.remove("volume-visible");
    }, 1250);

}


// Наведение мыши

musicControl.addEventListener("mouseenter", showVolumePanel);

// Нажатие на значок музыки

musicToggle.addEventListener("click", showVolumePanel);

// Изменение громкости

volumeSlider.addEventListener("input", showVolumePanel);
