"use strict";

const STORAGE_KEYS = {
    history: "bmi-calculator-history",
    theme: "bmi-calculator-theme"
};

const LIMITS = {
    minHeight: 50,
    maxHeight: 300,
    minWeight: 10,
    maxWeight: 500,
    maxHistoryItems: 5
};

const BMI_LIMITS = {
    underweight: 18.5,
    normal: 25,
    overweight: 30
};

// Form elements
const bmiForm = document.getElementById("bmiForm");
const heightInput = document.getElementById("height");
const weightInput = document.getElementById("weight");
const heightShell = document.getElementById("heightShell");
const weightShell = document.getElementById("weightShell");
const heightError = document.getElementById("heightError");
const weightError = document.getElementById("weightError");
const resetButton = document.getElementById("resetButton");

// Result elements
const resultPanel = document.getElementById("resultPanel");
const bmiNumber = document.getElementById("bmiNumber");
const categoryBadge = document.getElementById("categoryBadge");
const resultDescription = document.getElementById("resultDescription");
const gaugeMarker = document.getElementById("gaugeMarker");
const healthyRange = document.getElementById("healthyRange");
const copyButton = document.getElementById("copyButton");

// History elements
const historyList = document.getElementById("historyList");
const emptyHistory = document.getElementById("emptyHistory");
const clearHistoryButton = document.getElementById("clearHistoryButton");

// Theme and toast
const themeButton = document.getElementById("themeButton");
const themeIcon = document.getElementById("themeIcon");
const toast = document.getElementById("toast");

let latestResult = null;
let toastTimer = null;

initializeApp();

function initializeApp() {
    applySavedTheme();
    renderHistory();
    heightInput.focus();
}

bmiForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const heightText = heightInput.value.trim();
    const weightText = weightInput.value.trim();

    const height = Number(heightText);
    const weight = Number(weightText);

    const isValid = validateInputs(
        heightText,
        weightText,
        height,
        weight
    );

    if (!isValid) {
        hideResult();
        focusFirstInvalidInput();
        return;
    }

    const bmi = calculateBMI(height, weight);
    const details = getBMIDetails(bmi);
    const range = calculateHealthyWeightRange(height);

    latestResult = {
        height,
        weight,
        bmi: Number(bmi.toFixed(2)),
        category: details.category,
        timestamp: new Date().toISOString()
    };

    displayResult(bmi, details, range);
    saveCalculation(latestResult);
    renderHistory();
});

function validateInputs(heightText, weightText, height, weight) {
    clearValidation();

    let isValid = true;

    if (heightText === "") {
        showFieldError(
            heightInput,
            heightShell,
            heightError,
            "Please enter your height."
        );
        isValid = false;
    } else if (!Number.isFinite(height)) {
        showFieldError(
            heightInput,
            heightShell,
            heightError,
            "Please enter a valid height."
        );
        isValid = false;
    } else if (
        height < LIMITS.minHeight ||
        height > LIMITS.maxHeight
    ) {
        showFieldError(
            heightInput,
            heightShell,
            heightError,
            `Height must be between ${LIMITS.minHeight} and ${LIMITS.maxHeight} cm.`
        );
        isValid = false;
    }

    if (weightText === "") {
        showFieldError(
            weightInput,
            weightShell,
            weightError,
            "Please enter your weight."
        );
        isValid = false;
    } else if (!Number.isFinite(weight)) {
        showFieldError(
            weightInput,
            weightShell,
            weightError,
            "Please enter a valid weight."
        );
        isValid = false;
    } else if (
        weight < LIMITS.minWeight ||
        weight > LIMITS.maxWeight
    ) {
        showFieldError(
            weightInput,
            weightShell,
            weightError,
            `Weight must be between ${LIMITS.minWeight} and ${LIMITS.maxWeight} kg.`
        );
        isValid = false;
    }

    return isValid;
}

function calculateBMI(heightInCentimetres, weightInKilograms) {
    const heightInMetres = heightInCentimetres / 100;
    return weightInKilograms / (heightInMetres ** 2);
}

function getBMIDetails(bmi) {
    if (bmi < BMI_LIMITS.underweight) {
        return {
            category: "Underweight",
            className: "badge-underweight",
            description:
                "Your BMI is below the commonly used healthy adult range."
        };
    }

    if (bmi < BMI_LIMITS.normal) {
        return {
            category: "Normal Weight",
            className: "badge-normal",
            description:
                "Your BMI falls within the commonly used healthy adult range."
        };
    }

    if (bmi < BMI_LIMITS.overweight) {
        return {
            category: "Overweight",
            className: "badge-overweight",
            description:
                "Your BMI is above the commonly used healthy adult range."
        };
    }

    return {
        category: "Obese",
        className: "badge-obese",
        description:
            "Your BMI is considerably above the commonly used healthy adult range."
    };
}

function calculateHealthyWeightRange(heightInCentimetres) {
    const heightInMetres = heightInCentimetres / 100;
    const minimumWeight = BMI_LIMITS.underweight * (heightInMetres ** 2);
    const maximumWeight = 24.9 * (heightInMetres ** 2);

    return {
        minimum: minimumWeight.toFixed(1),
        maximum: maximumWeight.toFixed(1)
    };
}

function displayResult(bmi, details, range) {
    bmiNumber.textContent = bmi.toFixed(2);
    categoryBadge.textContent = details.category;
    categoryBadge.className = `category-badge ${details.className}`;
    resultDescription.textContent = details.description;
    healthyRange.textContent = `${range.minimum} – ${range.maximum} kg`;

    const markerPosition = getGaugePosition(bmi);
    gaugeMarker.style.setProperty("--marker-position", `${markerPosition}%`);

    // Restart the reveal animation.
    resultPanel.classList.add("hidden");

    requestAnimationFrame(function () {
        resultPanel.classList.remove("hidden");

        resultPanel.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });
    });
}

function getGaugePosition(bmi) {
    const minimumGaugeBMI = 10;
    const maximumGaugeBMI = 40;
    const clampedBMI = Math.min(
        Math.max(bmi, minimumGaugeBMI),
        maximumGaugeBMI
    );

    return (
        ((clampedBMI - minimumGaugeBMI) /
            (maximumGaugeBMI - minimumGaugeBMI)) *
        100
    );
}

function showFieldError(input, shell, errorElement, message) {
    shell.classList.add("has-error");
    errorElement.textContent = message;
    input.setAttribute("aria-invalid", "true");
}

function clearValidation() {
    heightShell.classList.remove("has-error");
    weightShell.classList.remove("has-error");

    heightError.textContent = "";
    weightError.textContent = "";

    heightInput.removeAttribute("aria-invalid");
    weightInput.removeAttribute("aria-invalid");
}

function focusFirstInvalidInput() {
    if (heightInput.getAttribute("aria-invalid") === "true") {
        heightInput.focus();
        return;
    }

    if (weightInput.getAttribute("aria-invalid") === "true") {
        weightInput.focus();
    }
}

function hideResult() {
    resultPanel.classList.add("hidden");
    latestResult = null;
}

heightInput.addEventListener("input", function () {
    clearSingleFieldError(heightInput, heightShell, heightError);
});

weightInput.addEventListener("input", function () {
    clearSingleFieldError(weightInput, weightShell, weightError);
});

function clearSingleFieldError(input, shell, errorElement) {
    shell.classList.remove("has-error");
    errorElement.textContent = "";
    input.removeAttribute("aria-invalid");
}

resetButton.addEventListener("click", function () {
    bmiForm.reset();
    clearValidation();
    hideResult();

    bmiNumber.textContent = "0.00";
    categoryBadge.textContent = "";
    categoryBadge.className = "category-badge";
    resultDescription.textContent = "";
    healthyRange.textContent = "—";
    gaugeMarker.style.setProperty("--marker-position", "0%");

    heightInput.focus();
});

copyButton.addEventListener("click", async function () {
    if (!latestResult) {
        showToast("Calculate your BMI first.");
        return;
    }

    const text =
        `BMI: ${latestResult.bmi.toFixed(2)} | ` +
        `Category: ${latestResult.category} | ` +
        `Height: ${latestResult.height} cm | ` +
        `Weight: ${latestResult.weight} kg`;

    try {
        await navigator.clipboard.writeText(text);
        showToast("Result copied to clipboard.");
    } catch {
        showToast("Copy failed. Please copy the result manually.");
    }
});

function getHistory() {
    try {
        const storedHistory = localStorage.getItem(STORAGE_KEYS.history);
        const parsedHistory = storedHistory
            ? JSON.parse(storedHistory)
            : [];

        return Array.isArray(parsedHistory) ? parsedHistory : [];
    } catch {
        return [];
    }
}

function saveCalculation(calculation) {
    const history = getHistory();

    const updatedHistory = [
        calculation,
        ...history
    ].slice(0, LIMITS.maxHistoryItems);

    localStorage.setItem(
        STORAGE_KEYS.history,
        JSON.stringify(updatedHistory)
    );
}

function renderHistory() {
    const history = getHistory();

    historyList.replaceChildren();

    const hasHistory = history.length > 0;

    emptyHistory.classList.toggle("hidden", hasHistory);
    clearHistoryButton.classList.toggle("hidden", !hasHistory);

    history.forEach(function (item) {
        const historyCard = document.createElement("article");
        historyCard.className = "history-card";

        const historyMain = document.createElement("div");
        historyMain.className = "history-main";

        const category = document.createElement("strong");
        category.textContent = item.category;

        const measurements = document.createElement("span");
        measurements.textContent =
            `${item.height} cm • ${item.weight} kg`;

        const date = document.createElement("span");
        date.className = "history-meta";
        date.textContent = formatDate(item.timestamp);

        const value = document.createElement("div");
        value.className = "history-value";
        value.textContent = Number(item.bmi).toFixed(2);

        historyMain.append(category, measurements, date);
        historyCard.append(historyMain, value);
        historyList.append(historyCard);
    });
}

function formatDate(timestamp) {
    const date = new Date(timestamp);

    if (Number.isNaN(date.getTime())) {
        return "Saved calculation";
    }

    return new Intl.DateTimeFormat("en-IN", {
        dateStyle: "medium",
        timeStyle: "short"
    }).format(date);
}

clearHistoryButton.addEventListener("click", function () {
    localStorage.removeItem(STORAGE_KEYS.history);
    renderHistory();
    showToast("Calculation history cleared.");
});

themeButton.addEventListener("click", function () {
    const isDark = document.body.classList.toggle("dark-theme");
    const selectedTheme = isDark ? "dark" : "light";

    localStorage.setItem(STORAGE_KEYS.theme, selectedTheme);
    updateThemeButton(isDark);
});

function applySavedTheme() {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    const prefersDarkTheme = window.matchMedia(
        "(prefers-color-scheme: dark)"
    ).matches;

    const shouldUseDarkTheme =
        savedTheme === "dark" ||
        (savedTheme === null && prefersDarkTheme);

    document.body.classList.toggle(
        "dark-theme",
        shouldUseDarkTheme
    );

    updateThemeButton(shouldUseDarkTheme);
}

function updateThemeButton(isDark) {
    themeIcon.textContent = isDark ? "☀" : "☾";
    themeButton.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
    );
    themeButton.title =
        isDark ? "Switch to light theme" : "Switch to dark theme";
}

function showToast(message) {
    window.clearTimeout(toastTimer);

    toast.textContent = message;
    toast.classList.remove("hidden");

    toastTimer = window.setTimeout(function () {
        toast.classList.add("hidden");
    }, 2500);
}
