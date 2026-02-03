const imageCanvas = document.querySelector("#image-canvas");
const ctx = imageCanvas.getContext("2d");
const imageInput = document.querySelector("#image-input");
const filtersContainer = document.querySelector("#filters-container");
const presetsContainer = document.querySelector("#presets-container");
const placeHolder = document.querySelector(".place-holder");

let img = null;

// Initial Filter Values
const filters = {
    brightness: { value: 100, min: 0, max: 200, unit: "%" },
    contrast: { value: 100, min: 0, max: 200, unit: "%" },
    saturate: { value: 100, min: 0, max: 200, unit: "%" },
    "hue-rotate": { value: 0, min: 0, max: 360, unit: "deg" },
    blur: { value: 0, min: 0, max: 20, unit: "px" },
    grayscale: { value: 0, min: 0, max: 100, unit: "%" },
    sepia: { value: 0, min: 0, max: 100, unit: "%" },
    invert: { value: 0, min: 0, max: 100, unit: "%" }
};

// Preset Definitions
const presets = {
    Vintage: { sepia: 50, contrast: 120, brightness: 90 },
    Noir: { grayscale: 100, contrast: 130 },
    Chrome: { saturate: 150, contrast: 110 },
    None: { brightness: 100, contrast: 100, saturate: 100, "hue-rotate": 0, blur: 0, grayscale: 0, sepia: 0, invert: 0 }
};

function applyFilters() {
    if (!img) return;
    ctx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
    
    let filterString = Object.keys(filters).map(key => {
        return `${key}(${filters[key].value}${filters[key].unit})`;
    }).join(" ");
    
    ctx.filter = filterString;
    ctx.drawImage(img, 0, 0);
}

function createFilterElements() {
    filtersContainer.innerHTML = "";
    Object.keys(filters).forEach(key => {
        const div = document.createElement("div");
        div.className = "filter-group";
        div.innerHTML = `<p>${key.toUpperCase()}</p>
            <input type="range" min="${filters[key].min}" max="${filters[key].max}" value="${filters[key].value}">`;
        
        div.querySelector("input").addEventListener("input", (e) => {
            filters[key].value = e.target.value;
            applyFilters();
        });
        filtersContainer.appendChild(div);
    });
}

imageInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    img = new Image();
    img.src = URL.createObjectURL(file);
    img.onload = () => {
        imageCanvas.width = img.width;
        imageCanvas.height = img.height;
        imageCanvas.style.display = "block";

function createPresetElements() {
    presetsContainer.innerHTML = "";
    Object.keys(presets).forEach(key => {
        const button = document.createElement("button");
        button.innerText = key;
        button.className = "btn";
        button.addEventListener("click", () => {
            Object.keys(filters).forEach(filterKey => {
                filters[filterKey].value = presets[key][filterKey] || filters[filterKey].value;
            });
            applyFilters();
        });
        presetsContainer.appendChild(button);
    });
}

createPresetElements();
        placeHolder.style.display = "none";
        applyFilters();
    };
});

document.querySelector("#download-button").addEventListener("click", () => {
    const link = document.createElement("a");
    link.download = "edited-image.png";
    link.href = imageCanvas.toDataURL();
    link.click();
});

document.querySelector("#reset-button").addEventListener("click", () => {
    Object.keys(filters).forEach(key => filters[key].value = (key === 'brightness' || key === 'contrast' || key === 'saturate' ? 100 : 0));
    createFilterElements();
    applyFilters();
});

createFilterElements();
createPresetElements();