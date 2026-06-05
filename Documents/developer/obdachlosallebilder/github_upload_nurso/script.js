// =============== GLOBAL VARIABLES ===============
let formationCenterX = 0;
let formationCenterY = 0;
let currentFormation = 'halbkreis';
let formationModeEnabled = true;

// =============== SHARK TYPES DATA ===============
const sharkTypes = {
    white: {
        name: "Weißer Hai",
        shortName: "Weißer",
        color: "#a0a0a0",
        size: 1.2,
        dangerLevel: 3,
        description: "Der Große Weiße Hai ist einer der bekanntesten Haie. Neugierig, kann aggressiv sein, greift aber selten Menschen an.",
        sizeRange: "4–6 Meter",
        habitat: "Weltweit in kühlen und gemäßigten Gewässern",
        behavior: "aggressive",
        image: "🦈"
    },
    reef: {
        name: "Weißspitzen-Riffhai",
        shortName: "Riffhai",
        color: "#5a7d9a",
        size: 0.9,
        dangerLevel: 2,
        description: "Häufig bei Tauchgängen in Korallenriffen zu sehen. Meist friedlich, aber neugierig. Selten aggressiv.",
        sizeRange: "1.5–2 Meter",
        habitat: "Tropische und subtropische Korallenriffe",
        behavior: "curious",
        image: "🦈"
    },
    whale: {
        name: "Walhai",
        shortName: "Walhai",
        color: "#6b8cae",
        size: 2.0,
        dangerLevel: 1,
        description: "Der größte Fisch der Welt! Harmloser Filterfresser, ernährt sich von Plankton. Sehr sanftmütig.",
        sizeRange: "4–12 Meter",
        habitat: "Tropische und subtropische Meere",
        behavior: "peaceful",
        image: "🐋"
    },
    bull: {
        name: "Bullenhai",
        shortName: "Bulle",
        color: "#656565",
        size: 1.1,
        dangerLevel: 3,
        description: "Aggressiv und territorial. Bullenhaie sind für viele Vorfälle verantwortlich, da sie oft in flachen Küstengewässern leben.",
        sizeRange: "2–3.5 Meter",
        habitat: "Weltweit in warmen Küstengewässern und Flüssen",
        behavior: "aggressive",
        image: "🦈"
    },
    nurse: {
        name: "Ammenhai",
        shortName: "Amme",
        color: "#8b6b4a",
        size: 1.0,
        dangerLevel: 1,
        description: "Friedlich und neugierig. Oft in flachem Wasser zu finden. Greift Menschen nur an, wenn provoziert.",
        sizeRange: "2–3 Meter",
        habitat: "Atlantik und östlicher Pazifik, oft in flachen Küstengewässern",
        behavior: "peaceful",
        image: "🦈"
    },
    tiger: {
        name: "Tigerhai",
        shortName: "Tiger",
        color: "#7a6b5e",
        size: 1.3,
        dangerLevel: 3,
        description: "Allesfresser mit breitem Speiseplan. Unberechenbar, aber Angriffe auf Menschen sind selten.",
        sizeRange: "3–5 Meter",
        habitat: "Tropische und subtropische Meere weltweit",
        behavior: "unpredictable",
        image: "🦈"
    },
    hammerhead: {
        name: "Hammerhai",
        shortName: "Hammer",
        color: "#8a8a8a",
        size: 1.1,
        dangerLevel: 2,
        description: "Auffällig durch seinen hammerförmigen Kopf. Meist scheu, aber neugierig. Selten aggressiv.",
        sizeRange: "2–4 Meter",
        habitat: "Weltweit in warmen Gewässern",
        behavior: "curious",
        image: "🦈"
    }
};

// =============== INIT SHARK TYPE UI ===============
function initSharkTypeUI() {
    const container = document.getElementById("shark-types-container");
    const countsContainer = document.getElementById("shark-counts-container");
    const infoBox = document.getElementById("shark-info-preview");

    for (const [key, shark] of Object.entries(sharkTypes)) {
        const cardDiv = document.createElement("div");
        cardDiv.className = `shark-card danger-${shark.dangerLevel}`;
        cardDiv.dataset.sharkKey = key;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.id = `shark-type-${key}`;
        checkbox.value = key;
        checkbox.dataset.sharkKey = key;

        const label = document.createElement("label");
        label.className = "shark-card-label";
        label.htmlFor = `shark-type-${key}`;
        label.innerHTML = `${shark.image} <strong>${shark.name}</strong> <span style="color: ${shark.dangerLevel === 3 ? '#ff6b6b' : shark.dangerLevel === 2 ? '#ffd166' : '#06d6a0'}">${"⚠️".repeat(shark.dangerLevel)}</span>`;

        cardDiv.appendChild(checkbox);
        cardDiv.appendChild(label);

        cardDiv.addEventListener("mouseenter", () => {
            showSharkInfo(shark);
        });
        cardDiv.addEventListener("mouseleave", () => {
            infoBox.style.display = "none";
        });
        cardDiv.addEventListener("click", (e) => {
            if (e.target.type !== 'number') {
                checkbox.checked = !checkbox.checked;
                const countInput = document.getElementById(`shark-count-${key}`);
                if (countInput) {
                    countInput.disabled = !checkbox.checked;
                    if (!checkbox.checked) countInput.value = "0";
                }
                cardDiv.classList.toggle("selected", checkbox.checked);
            }
        });

        container.appendChild(cardDiv);

        const countDiv = document.createElement("div");
        countDiv.className = "count-card";

        const countLabel = document.createElement("label");
        countLabel.htmlFor = `shark-count-${key}`;
        countLabel.textContent = `${shark.shortName || shark.name}:`;

        const countInput = document.createElement("input");
        countInput.type = "number";
        countInput.id = `shark-count-${key}`;
        countInput.value = "0";
        countInput.min = "0";
        countInput.max = "5";

        countInput.disabled = true;
        checkbox.addEventListener("change", () => {
            countInput.disabled = !checkbox.checked;
            if (!checkbox.checked) countInput.value = "0";
            cardDiv.classList.toggle("selected", checkbox.checked);
        });

        countDiv.appendChild(countLabel);
        countDiv.appendChild(countInput);
        countsContainer.appendChild(countDiv);
    }

    const reefCheckbox = document.getElementById("shark-type-reef");
    const reefCount = document.getElementById("shark-count-reef");
    const reefCard = document.querySelector(`.shark-card[data-shark-key="reef"]`);
    if (reefCheckbox && reefCount && reefCard) {
        reefCheckbox.checked = true;
        reefCount.disabled = false;
        reefCount.value = "3";
        reefCard.classList.add("selected");
    }
}

function showSharkInfo(shark) {
    const infoBox = document.getElementById("shark-info-preview");
    const title = document.getElementById("shark-info-title");
    const description = document.getElementById("shark-info-description");
    const dangerIcons = document.getElementById("shark-danger-icons");
    const sizeRange = document.getElementById("shark-size-range");
    const habitat = document.getElementById("shark-habitat");

    title.innerHTML = `${shark.image} ${shark.name}`;
    description.textContent = shark.description;
    dangerIcons.innerHTML = "⚠️".repeat(shark.dangerLevel);
    sizeRange.textContent = shark.sizeRange;
    habitat.textContent = shark.habitat;

    infoBox.style.borderLeftColor = shark.dangerLevel === 3 ? "#ff6b6b" :
                                      shark.dangerLevel === 2 ? "#ffd166" : "#06d6a0";

    infoBox.style.display = "block";
}

// =============== SETUP ===============
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let divers = [];
let sharks = [];
let bubbles = [];
let smallFish = [];
let objects = [];

let boat = { x: 400, y: 140 };

let selected = null;
let started = false;
let time = 0;
let lastTime = performance.now();
let fishStartTime = 0;
let hudVisible = true;
let shakeIntensity = 0;
let hasCameraman = true;

let bgColor1 = "#003366";
let bgColor2 = "#000d1f";

const keys = {};

// =============== INIT ===============
window.addEventListener("DOMContentLoaded", () => {
    initSharkTypeUI();
});

// =============== INPUT ===============
document.addEventListener("keydown", e => keys[e.key.toLowerCase()] = true);
document.addEventListener("keyup", e => keys[e.key.toLowerCase()] = false);

canvas.addEventListener("mousedown", (e) => {
    if (!started) return;
    const mouse = getMouse(e);
    
    if (e.button === 0) {
        selected = null;
        for (let i = objects.length - 1; i >= 0; i--) {
            const o = objects[i];
            if (Math.hypot(mouse.x - o.x, mouse.y - o.y) < 45) {
                selected = o;
                break;
            }
        }
    } else if (e.button === 2 && formationModeEnabled) {
        e.preventDefault();
        moveFormationTo(mouse.x, mouse.y);
    }
});

document.getElementById("bgColor").addEventListener("input", function() {
    bgColor1 = this.value;
    bgColor2 = adjustColor(this.value, -45);
});

function adjustColor(hex, amount) {
    let r = parseInt(hex.substr(1,2), 16);
    let g = parseInt(hex.substr(3,2), 16);
    let b = parseInt(hex.substr(5,2), 16);
    r = Math.max(0, Math.min(255, r + amount));
    g = Math.max(0, Math.min(255, g + amount));
    b = Math.max(0, Math.min(255, b + amount));
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

// =============== TOGGLE FORMATION MODE ===============
function toggleFormationMode() {
    formationModeEnabled = !formationModeEnabled;
    const btn = document.getElementById("toggle-formation-btn");
    
    if (formationModeEnabled) {
        btn.textContent = "Formation verschieben: EIN";
        canvas.style.cursor = "crosshair";
        document.getElementById("formation-hint").style.display = "block";
    } else {
        btn.textContent = "Formation verschieben: AUS";
        canvas.style.cursor = "default";
        document.getElementById("formation-hint").style.display = "none";
    }
}

// =============== HUD TOGGLE ===============
function toggleHUD() {
    hudVisible = !hudVisible;
    const hud = document.getElementById("hud");
    const btn = document.getElementById("toggle-hud-btn");

    if (hudVisible) {
        hud.style.display = "block";
        btn.textContent = "HUD On / Off";
    } else {
        hud.style.display = "none";
        btn.textContent = "HUD On / Off";
    }
}

// =============== FORMATIONS ===============
function setFormation(formation) {
    if (!started || divers.length === 0) return;
    
    currentFormation = formation;
    const centerX = formationCenterX || canvas.width / 2;
    const centerY = formationCenterY || canvas.height / 3;
    const radius = 150;
    const diverCount = divers.length;
    
    switch (formation) {
        case 'halbkreis':
            const angleStep = Math.PI / (diverCount - 1);
            divers.forEach((d, i) => {
                const angle = -Math.PI / 2 + angleStep * i;
                d.x = centerX + Math.cos(angle) * radius;
                d.y = centerY + Math.sin(angle) * radius * 0.6;
            });
            break;
            
        case 'stern':
            const starAngleStep = (2 * Math.PI) / diverCount;
            divers.forEach((d, i) => {
                const angle = starAngleStep * i;
                d.x = centerX + Math.cos(angle) * radius;
                d.y = centerY + Math.sin(angle) * radius;
            });
            break;
            
        case 'linie':
            const lineSpacing = 60;
            const startX = centerX - (diverCount * lineSpacing) / 2 + lineSpacing / 2;
            divers.forEach((d, i) => {
                d.x = startX + i * lineSpacing;
                d.y = centerY;
            });
            break;
    }
    
    const cameraman = divers.find(d => d.isCameraman);
    if (cameraman) {
        cameraman.x = centerX;
        cameraman.y = centerY + 30;
    }
    
    formationCenterX = centerX;
    formationCenterY = centerY;
}

// Funktion zum Verschieben der Formation an eine neue Position
function moveFormationTo(newX, newY) {
    if (!started || divers.length === 0) return;
    
    const dx = newX - formationCenterX;
    const dy = newY - formationCenterY;
    
    divers.forEach(d => {
        d.x += dx;
        d.y += dy;
    });
    
    formationCenterX = newX;
    formationCenterY = newY;
    
    const cameraman = divers.find(d => d.isCameraman);
    if (cameraman) {
        cameraman.x = formationCenterX;
        cameraman.y = formationCenterY + 30;
    }
}

// =============== START ===============
function start() {
    const dCount = parseInt(document.getElementById("diversCount").value);
    const startDepth = parseInt(document.getElementById("depth").value);
    hasCameraman = document.getElementById("hasCameraman").value === "true";

    divers = [];
    sharks = [];
    bubbles = [];
    smallFish = [];

    let totalSharks = 0;
    for (const [key, shark] of Object.entries(sharkTypes)) {
        const checkbox = document.getElementById(`shark-type-${key}`);
        const countInput = document.getElementById(`shark-count-${key}`);
        if (checkbox && checkbox.checked && countInput) {
            const count = parseInt(countInput.value) || 0;
            totalSharks += count;
            for (let i = 0; i < count; i++) {
                sharks.push({
                    x: 150 + Math.random() * (canvas.width * 0.35),
                    y: 120 + Math.random() * (canvas.height - 300),
                    id: sharks.length + 1,
                    type: "shark",
                    angle: Math.random() * Math.PI * 2,
                    sharkType: key,
                    size: shark.size,
                    color: shark.color
                });
            }
        }
    }

    if (totalSharks === 0) {
        for (let i = 0; i < 3; i++) {
            sharks.push({
                x: 150 + Math.random() * (canvas.width * 0.35),
                y: 120 + Math.random() * (canvas.height - 300),
                id: i + 1,
                type: "shark",
                angle: Math.random() * Math.PI * 2,
                sharkType: "reef",
                size: sharkTypes.reef.size,
                color: sharkTypes.reef.color
            });
        }
    }

    const totalDivers = hasCameraman ? dCount : dCount;
    formationCenterX = canvas.width / 2;
    formationCenterY = canvas.height / 3;
    
    for (let i = 0; i < totalDivers; i++) {
        divers.push({
            x: 0,
            y: 0,
            id: i + 1,
            type: "diver",
            bob: Math.random() * Math.PI * 2,
            angle: 0,
            stressed: false,
            isCameraman: hasCameraman && i === totalDivers - 1
        });
    }

    objects = [...divers, ...sharks];
    started = true;
    fishStartTime = time;

    boat.x = 350;
    boat.y = 140;

    document.getElementById("setup").style.display = "none";
    document.getElementById("hud").style.display = "block";
    document.getElementById("color-picker").style.display = "block";
    
    setFormation('halbkreis');
}

// =============== SMALL FISH ===============
function createSmallFish() {
    smallFish = [];
    for (let i = 0; i < 4; i++) {
        smallFish.push({
            x: -60 - i * 80,
            y: canvas.height - 110 + Math.random() * 50,
            speed: 14 + Math.random() * 12,
            direction: 1,
            size: 24 + Math.random() * 12,
            bob: Math.random() * Math.PI * 2
        });
    }
}

function updateSmallFish(dt) {
    if (time - fishStartTime < 8) return;
    if (smallFish.length === 0) createSmallFish();

    smallFish.forEach(f => {
        f.x += f.speed * f.direction * dt;
        f.bob += dt * 6;

        if (f.x > canvas.width + 50 && f.direction === 1) f.direction = -1;
        if (f.x < -50 && f.direction === -1) f.direction = 1;
    });
}

function drawSmallFish() {
    if (time - fishStartTime < 8) return;

    ctx.shadowBlur = 10;
    ctx.shadowColor = "rgba(0,0,0,0.5)";

    smallFish.forEach(f => {
        ctx.save();
        ctx.translate(f.x, f.y + Math.sin(f.bob) * 4);
        if (f.direction === -1) ctx.scale(-1, 1);

        ctx.fillStyle = "#111111";
        ctx.beginPath();
        ctx.ellipse(0, 0, f.size, f.size * 0.45, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#bb0000";
        ctx.beginPath();
        ctx.ellipse(-f.size*0.25, 0, f.size*0.55, f.size*0.28, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#880000";
        ctx.beginPath();
        ctx.moveTo(-f.size*0.4, -f.size*0.35);
        ctx.lineTo(0, -f.size*0.7);
        ctx.lineTo(f.size*0.3, -f.size*0.35);
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(-f.size*0.85, 0);
        ctx.lineTo(-f.size*1.1, -f.size*0.35);
        ctx.lineTo(-f.size*1.1, f.size*0.35);
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(f.size * 0.35, -6, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#000000";
        ctx.beginPath();
        ctx.arc(f.size * 0.4, -6, 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    });
    ctx.shadowBlur = 0;
}

// =============== BOAT ===============
function drawBoat() {
    ctx.save();
    ctx.translate(boat.x, boat.y);

    ctx.fillStyle = "#f0f0f0";
    ctx.beginPath();
    ctx.moveTo(-38, 14);
    ctx.lineTo(38, 14);
    ctx.lineTo(22, -14);
    ctx.lineTo(-22, -14);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "#222";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(2, 14);
    ctx.lineTo(2, -62);
    ctx.stroke();

    ctx.fillStyle = "#ffcc00";
    ctx.beginPath();
    ctx.moveTo(2, -60);
    ctx.lineTo(38, -12);
    ctx.lineTo(2, -12);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
}

function updateBoat(dt) {
    const boatSpeed = 220;
    if (keys["t"]) boat.y -= boatSpeed * dt;
    if (keys["g"]) boat.y += boatSpeed * dt;
    if (keys["f"]) boat.x -= boatSpeed * dt;
    if (keys["h"]) boat.x += boatSpeed * dt;
}

// =============== HELPERS ===============
function getDistance(a, b) {
    return Math.hypot(a.x - b.x, a.y - b.y);
}

function createBubble(x, y) {
    bubbles.push({
        x: x + (Math.random() - 0.5) * 20,
        y: y + 10,
        size: Math.random() * 4 + 2,
        speed: Math.random() * 70 + 50
    });
}

function checkDistances() {
    divers.forEach(d => d.stressed = false);
    for (let d of divers) {
        for (let s of sharks) {
            if (getDistance(d, s) < 35) d.stressed = true;
        }
    }
}

function getMouse(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
}

// =============== UPDATE ===============
function update(dt) {
    if (!selected) {
        checkDistances();
        return;
    }

    const speed = 270;
    const rotSpeed = 3;

    if (selected.type === "diver") {
        if (keys["w"]) selected.y -= speed * dt;
        if (keys["s"]) selected.y += speed * dt;
        if (keys["a"]) selected.x -= speed * dt;
        if (keys["d"]) selected.x += speed * dt;
        if (Math.random() < 0.4) createBubble(selected.x - 8, selected.y + 5);
    }

    if (selected.type === "shark") {
        if (keys["i"]) selected.y -= speed * dt;
        if (keys["k"]) selected.y += speed * dt;
        if (keys["j"]) selected.x -= speed * dt;
        if (keys["l"]) selected.x += speed * dt;
    }

    if (keys["arrowleft"]) selected.angle -= rotSpeed * dt;
    if (keys["arrowright"]) selected.angle += rotSpeed * dt;

    checkDistances();

    if (shakeIntensity > 0) {
        shakeIntensity -= dt * 2;
        if (shakeIntensity < 0) shakeIntensity = 0;
    }
}

// =============== DRAW BACKGROUND ===============
function drawBackground() {
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, bgColor1);
    grad.addColorStop(1, bgColor2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "rgba(100, 200, 255, 0.08)";
    ctx.lineWidth = 60;
    for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        const offset = (time * 20 + i * 80) % (canvas.width + 400) - 200;
        ctx.moveTo(offset, 0);
        ctx.quadraticCurveTo(offset + 150, canvas.height * 0.4, offset + 80, canvas.height);
        ctx.stroke();
    }

    ctx.fillStyle = "rgba(255,255,255,0.06)";
    for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(0, 80 + i * 35);
        for (let x = 0; x < canvas.width; x += 15) {
            const y = 80 + i * 35 + Math.sin(x * 0.008 + time + i) * 12;
            ctx.lineTo(x, y);
        }
        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        ctx.fill();
    }
    drawCorals();
}

function drawCorals() {
    ctx.fillStyle = "#c23a6c";
    ctx.fillRect(canvas.width * 0.15, canvas.height - 90, 18, 90);
    ctx.beginPath(); ctx.arc(canvas.width * 0.16, canvas.height - 95, 28, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = "#e05a8c";
    ctx.beginPath(); ctx.arc(canvas.width * 0.22, canvas.height - 75, 22, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = "#1e8c4e";
    ctx.fillRect(canvas.width * 0.65, canvas.height - 110, 22, 110);
    ctx.beginPath(); ctx.ellipse(canvas.width * 0.67, canvas.height - 125, 35, 18, Math.PI/6, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = "#3cb878";
    ctx.beginPath(); ctx.arc(canvas.width * 0.72, canvas.height - 95, 25, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = "#c25e2e";
    ctx.fillRect(canvas.width * 0.88, canvas.height - 70, 15, 70);
    ctx.beginPath(); ctx.arc(canvas.width * 0.89, canvas.height - 75, 20, 0, Math.PI * 2); ctx.fill();
}

// =============== DRAW DIVER ===============
function drawDiver(d) {
    const bob = Math.sin(time * 4 + d.bob) * 1.5;
    ctx.save();
    ctx.translate(d.x, d.y + bob);
    ctx.rotate(d.angle);

    if (d.stressed) {
        ctx.shadowColor = "#ff4444";
        ctx.shadowBlur = 30;
    }

    if (d.isCameraman) {
        ctx.fillStyle = "#ff8800";
    } else {
        ctx.fillStyle = "#224488";
    }
    ctx.fillRect(-10, -18, 20, 36);
    ctx.fillStyle = "#ffddaa"; ctx.beginPath(); ctx.arc(0, -22, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#112233"; ctx.beginPath(); ctx.ellipse(4, -22, 11, 8.5, 0, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = "white";
    ctx.beginPath(); ctx.arc(0, -23, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(8, -23, 2.5, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = "#00aaff";
    ctx.beginPath(); ctx.moveTo(-10,15); ctx.lineTo(-25,8); ctx.lineTo(-25,22); ctx.fill();
    ctx.beginPath(); ctx.moveTo(10,15); ctx.lineTo(25,8); ctx.lineTo(25,22); ctx.fill();

    if (d.isCameraman) {
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 14px Arial";
        ctx.shadowBlur = 6; ctx.shadowColor = "black";
        ctx.fillText("Kamera", 0, -35);
    }

    ctx.fillStyle = "white";
    ctx.font = "bold 16px Arial";
    ctx.shadowBlur = 6; ctx.shadowColor = "black";
    ctx.fillText(d.id, 0, 0);
    ctx.restore();
}

// =============== DRAW SHARK ===============
function drawShark(s) {
    const sway = Math.sin(time * 6) * 2.5;
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.rotate(s.angle);

    const sharkType = sharkTypes[s.sharkType] || sharkTypes.reef;
    const scale = sharkType.size || 1.0;

    ctx.fillStyle = sharkType.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, 55 * scale, 20 * scale, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = adjustColor(sharkType.color, -20);
    ctx.beginPath();
    ctx.moveTo(-8 * scale, -22 * scale);
    ctx.lineTo(12 * scale, 0);
    ctx.lineTo(-8 * scale, 22 * scale);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-48 * scale, 0);
    ctx.lineTo(-70 * scale, -22 * scale + sway);
    ctx.lineTo(-70 * scale, 22 * scale - sway);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.font = `bold ${14 * scale}px Arial`;
    ctx.shadowBlur = 8;
    ctx.shadowColor = "black";
    ctx.fillText(s.id, -65 * scale, 5 * scale);

    ctx.fillStyle = "#ffeb3b";
    ctx.font = `bold ${12 * scale}px Arial`;
    ctx.fillText(sharkType.shortName || sharkType.name, -20 * scale, -30 * scale);

    if (s.sharkType === "whale") {
        ctx.strokeStyle = "rgba(255, 255, 255, 0.3)";
        ctx.lineWidth = 2 * scale;
        for (let i = -3; i <= 3; i++) {
            ctx.beginPath();
            ctx.moveTo(-50 * scale, i * 10 * scale);
            ctx.lineTo(50 * scale, i * 10 * scale);
            ctx.stroke();
        }
    } else if (s.sharkType === "tiger") {
        ctx.strokeStyle = "rgba(0, 0, 0, 0.3)";
        ctx.lineWidth = 3 * scale;
        for (let i = -2; i <= 2; i++) {
            ctx.beginPath();
            ctx.moveTo(-40 * scale, i * 15 * scale);
            ctx.lineTo(30 * scale, i * 15 * scale);
            ctx.stroke();
        }
    } else if (s.sharkType === "hammerhead") {
        ctx.fillStyle = adjustColor(sharkType.color, -10);
        ctx.beginPath();
        ctx.ellipse(-20 * scale, 0, 15 * scale, 8 * scale, 0, 0, Math.PI * 2);
        ctx.ellipse(20 * scale, 0, 15 * scale, 8 * scale, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(22 * scale, -6 * scale, 8 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#000";
    ctx.beginPath();
    ctx.arc(24 * scale, -6 * scale, 4 * scale, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
}

function drawBubbles(dt) {
    ctx.fillStyle = "rgba(220, 240, 255, 0.75)";
    for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        ctx.globalAlpha = Math.max(b.size / 7, 0.3);
        ctx.beginPath(); ctx.arc(b.x, b.y, b.size, 0, Math.PI * 2); ctx.fill();

        b.y -= b.speed * dt;
        b.x += Math.sin(time * 3 + i) * 20 * dt;
        b.size -= 0.5 * dt;
        if (b.size <= 0.6) bubbles.splice(i, 1);
    }
    ctx.globalAlpha = 1;
}

function drawDistanceLines() {
    ctx.lineWidth = 2;
    for (let d of divers) {
        for (let s of sharks) {
            const dist = getDistance(d, s);
            if (dist > 220) continue;
            let color = dist < 30 ? "#ff2222" : dist < 100 ? "#ffaa00" : "#ffee00";
            let alpha = dist < 30 ? 0.9 : dist < 100 ? 0.7 : 0.5;
            ctx.strokeStyle = color;
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(s.x, s.y);
            ctx.stroke();
        }
    }
    ctx.globalAlpha = 1;
}

function drawSelection() {
    if (!selected) return;
    const radius = selected.type === "shark" ? 68 : 42;
    if (selected.type === "shark") {
        const pulse = 0.75 + Math.sin(time * 9) * 0.25;
        ctx.strokeStyle = `rgba(255, 60, 60, ${pulse})`;
        ctx.shadowColor = "#ff2222";
        ctx.shadowBlur = 35;
    } else {
        ctx.strokeStyle = "rgba(255, 240, 100, 0.95)";
        ctx.shadowColor = "#ffeb3b";
        ctx.shadowBlur = 25;
    }
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(selected.x, selected.y, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.shadowBlur = 0;
}

// =============== MAIN DRAW ===============
function draw(dt) {
    if (shakeIntensity > 0) {
        ctx.save();
        ctx.translate(
            (Math.random() - 0.5) * shakeIntensity * 10,
            (Math.random() - 0.5) * shakeIntensity * 10
        );
    }

    drawBackground();
    drawBubbles(dt);
    drawDistanceLines();
    divers.forEach(drawDiver);
    sharks.forEach(drawShark);
    drawSmallFish();
    drawBoat();
    drawSelection();

    if (shakeIntensity > 0) {
        ctx.restore();
    }
}

// =============== HUD ===============
// =============== HUD ===============
function updateHUD() {

    document.getElementById("info").innerHTML =
        `🧑 Taucher: <b>${divers.length}</b> &nbsp;&nbsp; 🦈 Haie: <b>${sharks.length}</b>`;

    let boatDistancesHTML = `<b>⛵ Schiff → Taucher:</b><br>`;
    divers.forEach(d => {
        const dist = getDistance(boat, d);
        const meters = dist / 6;
        boatDistancesHTML += `→ ${d.isCameraman ? 'Kamera' : 'Taucher ' + d.id}: <b>${meters.toFixed(1)} m</b><br>`;
    });
    document.getElementById("boat-distance").innerHTML = boatDistancesHTML;

    const listDiv = document.getElementById("distance-list");
    const warnDiv = document.getElementById("warning");

    if (selected && selected.type === "diver") {

        document.getElementById("active").innerHTML =
            `🎯 ${selected.isCameraman ? 'Kameramann' : 'Taucher'} <b>#${selected.id}</b>`;

        let html = `<b>${selected.isCameraman ? 'Kameramann' : 'Taucher ' + selected.id} → Haie:</b><br>`;

        const sorted = [...sharks].sort(
            (a, b) => getDistance(selected, a) - getDistance(selected, b)
        );

        sorted.forEach(s => {
            const meters = getDistance(selected, s) / 6;
            const sharkType = sharkTypes[s.sharkType] || sharkTypes.reef;
            const dangerIcons = "⚠️".repeat(sharkType.dangerLevel);

            html += `→ ${sharkType.image} <b>${s.id} (${sharkType.name})</b>: ${meters.toFixed(1)} m ${dangerIcons}<br>`;
        });

        listDiv.innerHTML = html;

        let minDist = Infinity;
        let closestSharkType = null;

        sharks.forEach(s => {
            const dist = getDistance(selected, s);
            if (dist < minDist) {
                minDist = dist;
                closestSharkType = s.sharkType;
            }
        });

        const sharkType = closestSharkType
            ? sharkTypes[closestSharkType]
            : sharkTypes.reef;

        const meters = minDist / 6;

        // reine Schwellenbeschriftung (neutral)
        if (meters < 3.2) {
            
             

            warnDiv.classList.add("critical");
            warnDiv.style.background = "#ff0000";
            warnDiv.innerHTML = `Distanzstufe 3,2 m  – ${meters.toFixed(1)} m`;

            shakeIntensity = 0.5;

        } else if (meters < 10) {

            warnDiv.classList.remove("critical");
            warnDiv.style.background = "#ff8800";
            warnDiv.innerHTML = `Distanzstufe 10 m  – ${meters.toFixed(1)} m`;

        } else if (meters < 25) {

            warnDiv.classList.remove("critical");
            warnDiv.style.background = "#ffcc00";
            warnDiv.innerHTML = `Distanzstufe 25 m  – ${meters.toFixed(1)} m`;

        } else if (meters < 30) {

            warnDiv.classList.remove("critical");
            warnDiv.style.background = "#ffff88";
            warnDiv.innerHTML = `Distanzstufe 30 m  – ${meters.toFixed(1)} m`;

        } else {

            warnDiv.classList.remove("critical");
            warnDiv.style.background = "transparent";
            warnDiv.innerHTML = "";
        }

    } else {
        warnDiv.classList.remove("critical");
        warnDiv.style.background = "transparent";
        warnDiv.innerHTML = "";
        document.getElementById("active").innerHTML = "";
        listDiv.innerHTML = "";
    }
    
}
// =============== GAME LOOP ===============
function loop(now) {
    const dt = (now - lastTime) / 1000;
    lastTime = now;
    const clampedDt = Math.min(dt, 0.033);

    time += clampedDt;

    if (started) {
        update(clampedDt);
        updateSmallFish(clampedDt);
        updateBoat(clampedDt);
        draw(clampedDt);
        updateHUD();
    }

    requestAnimationFrame(loop);
}

requestAnimationFrame(loop);

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});