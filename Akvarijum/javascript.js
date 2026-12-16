

const aquarium = document.getElementById("aquarium");
const bubbleContainer = document.getElementById("bubbleContainer");

const waterSelect = document.getElementById("waterSelect");

const dayModeBtn = document.getElementById("dayModeBtn");
const nightModeBtn = document.getElementById("nightModeBtn");

const feedBtn = document.getElementById("feedBtn");
const lightBtn = document.getElementById("lightBtn");

const saveBtn = document.getElementById("saveBtn");
const clearBtn = document.getElementById("clearBtn");

const pngBtn = document.getElementById("pngBtn");
const pdfBtn = document.getElementById("pdfBtn");
const emailBtn = document.getElementById("emailBtn");

const fishInfo = document.getElementById("fishInfo");

const fishCount = document.getElementById("fishCount");
const decorationCount = document.getElementById("decorationCount");
const feedingCount = document.getElementById("feedingCount");

const emailModal = document.getElementById("emailModal");
const emailInput = document.getElementById("emailInput");
const sendEmailBtn = document.getElementById("sendEmailBtn");
const cancelEmailBtn = document.getElementById("cancelEmailBtn");


const fishData = {

    "Riba klaun": {
        image: "riba1.png",
        zone: "middle",
        zoneName: "Sredina",
        description: "Riba klaun poznata je po narandžastoj boji i bijelim prugama. Često živi u blizini morskih anemona."
    },

    "Plavi tang": {
        image: "riba2.png",
        zone: "middle",
        zoneName: "Sredina",
        description: "Plavi tang ima prepoznatljivu plavu boju i žuti rep. Veći dio vremena provodi plivajući među koraljima."
    },

    "Žuti tang": {
        image: "riba3.png",
        zone: "middle",
        zoneName: "Sredina",
        description: "Žuti tang je morska ribica intenzivne žute boje koja se hrani algama."
    },

    "Leptir-riba": {
        image: "riba4.png",
        zone: "middle",
        zoneName: "Sredina",
        description: "Leptir-ribe poznate su po svojim šarenim šarama i tankom tijelu. Najčešće se nalaze u blizini koraljnih grebena."
    },

    "Jastreb-riba": {
        image: "riba5.png",
        zone: "middle",
        zoneName: "Sredina",
        description: "Jastreb-riba često se odmara na koraljima i kamenju, odakle posmatra okolinu."
    },

    "Iglica": {
        image: "riba6.png",
        zone: "surface",
        zoneName: "Površina",
        description: "Iglica ima dugo i tanko tijelo. Često pliva blizu površine vode."
    },

    "Gobi": {
        image: "riba7.png",
        zone: "bottom",
        zoneName: "Dno",
        description: "Gobi je mala ribica koja često boravi blizu morskog dna i skriva se među pijeskom i kamenjem."
    },

    "Blenny": {
        image: "riba8.png",
        zone: "bottom",
        zoneName: "Dno",
        description: "Blenny je mala morska ribica koja se često zadržava na kamenju i među koraljima."
    }

};


let feedingTotal = 0;
let lightIsOn = true;
let currentMode = "day";


// Određivanje nasumične pozicije unutar zone
function getRandomPosition(zone) {

    const width = aquarium.clientWidth;
    const height = aquarium.clientHeight;

    let minY;
    let maxY;

    if (zone === "surface") {
        minY = 35;
        maxY = height * 0.27;
    } else if (zone === "middle") {
        minY = height * 0.32;
        maxY = height * 0.65;
    } else {
        minY = height * 0.73;
        maxY = height - 115;
    }

    const x = Math.random() * Math.max(0, width - 120);
    const y = minY + Math.random() * Math.max(0, maxY - minY);

    return { x, y };
}


// Ograničavanje pozicije elementa unutar akvarijuma
function limitPosition(element, x, y) {

    const maxX = aquarium.clientWidth - element.offsetWidth;
    const maxY = aquarium.clientHeight - element.offsetHeight;

    return {
        x: Math.max(0, Math.min(x, maxX)),
        y: Math.max(0, Math.min(y, maxY))
    };

}


// Ažuriranje broja elemenata
function updateCounters() {

    const fish = aquarium.querySelectorAll(".aquarium-item.fish-item");
    const decorations = aquarium.querySelectorAll(".aquarium-item.decoration-item");

    fishCount.textContent = fish.length;
    decorationCount.textContent = decorations.length;
    feedingCount.textContent = feedingTotal;

}


function showFishInfo(name) {

    const fish = fishData[name];

    if (!fish) {
        return;
    }

    fishInfo.innerHTML = `
        <img src="${fish.image}" alt="${name}">
        <h3>${name}</h3>
        <p><strong>Zona staništa:</strong> ${fish.zoneName}</p>
        <p>${fish.description}</p>
    `;

}


function makeDraggable(element) {

    let startX = 0;
    let startY = 0;
    let offsetX = 0;
    let offsetY = 0;
    let dragging = false;

    element.addEventListener("mousedown", function(e) {

        if (e.button !== 0) {
            return;
        }

        if (e.target.classList.contains("element-delete")) {
            return;
        }

        startX = e.clientX;
        startY = e.clientY;

        const rect = element.getBoundingClientRect();

        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;

        dragging = false;

        document.addEventListener("mousemove", drag);
        document.addEventListener("mouseup", dragEnd);

        e.preventDefault();

    });


    function drag(e) {

        const moveX = e.clientX - startX;
        const moveY = e.clientY - startY;

        if (!dragging) {

            if (Math.abs(moveX) < 4 && Math.abs(moveY) < 4) {
                return;
            }

            dragging = true;

            element.dataset.swimmingPaused = "true";
            element.dataset.dragged = "true";

        }

        const rect = aquarium.getBoundingClientRect();

        let newX = e.clientX - rect.left - offsetX;
        let newY = e.clientY - rect.top - offsetY;

        const position = limitPosition(element, newX, newY);

        element.style.left = position.x + "px";
        element.style.top = position.y + "px";

    }


    function dragEnd() {

        document.removeEventListener("mousemove", drag);
        document.removeEventListener("mouseup", dragEnd);

        if (dragging) {
            element.dataset.swimmingPaused = "false";
        }

        dragging = false;

    }

}

function addDeleteButton(wrapper) {

    const deleteButton = document.createElement("button");

    deleteButton.className = "element-delete";
    deleteButton.textContent = "×";
    deleteButton.title = "Obriši element";

    deleteButton.style.position = "absolute";
    deleteButton.style.top = "-8px";
    deleteButton.style.right = "-8px";

    deleteButton.addEventListener("click", function(e) {

        e.stopPropagation();

        wrapper.remove();

        updateCounters();

    });

    wrapper.appendChild(deleteButton);

}

/* plivanje ribica */

function startFishSwimming(fish) {

    const image = fish.querySelector(".aquarium-fish");

    let direction = Math.random() < 0.5 ? 1 : -1;

    const speed = 22 + Math.random() * 18;
    const amplitude = 5 + Math.random() * 7;
    const frequency = 0.0015 + Math.random() * 0.001;

    let previousTime = 0;
    let elapsed = Math.random() * 1000;

    let baseY = parseFloat(fish.style.top) || 0;

    // Početni smjer ribice
    image.style.transform =
        direction === 1 ? "scaleX(1)" : "scaleX(-1)";


    function swim(time) {

        if (!fish.isConnected) {
            return;
        }

        requestAnimationFrame(swim);

        // Pauziranje dok korisnik pomjera ribicu
        if (fish.dataset.swimmingPaused === "true") {
            previousTime = time;
            return;
        }

        if (!previousTime) {
            previousTime = time;
            return;
        }

        const delta = Math.min((time - previousTime) / 1000, 0.05);

        previousTime = time;
        elapsed += delta * 1000;

        const maxX = Math.max(
            0,
            aquarium.clientWidth - fish.offsetWidth
        );

        let currentX = parseFloat(fish.style.left) || 0;

        currentX += direction * speed * delta;

        // Promjena smjera na ivici akvarijuma
        if (currentX >= maxX) {

            currentX = maxX;
            direction = -1;

            image.style.transform = "scaleX(-1)";

        } else if (currentX <= 0) {

            currentX = 0;
            direction = 1;

            image.style.transform = "scaleX(1)";

        }

        fish.style.left = currentX + "px";

        // Blago kretanje gore-dolje
        const verticalMovement =
            Math.sin(elapsed * frequency) * amplitude;

        const maxY = Math.max(
            0,
            aquarium.clientHeight - fish.offsetHeight
        );

        const newY = Math.max(
            0,
            Math.min(baseY + verticalMovement, maxY)
        );

        fish.style.top = newY + "px";

    }

    requestAnimationFrame(swim);

}


/*dodavanje ribica */

function addFish(name, savedPosition = null) {

    const fish = fishData[name];

    if (!fish) {
        return;
    }

    const wrapper = document.createElement("div");

    wrapper.className = "aquarium-item fish-item";
    wrapper.dataset.name = name;
    wrapper.dataset.zone = fish.zone;

    wrapper.style.position = "absolute";
    wrapper.style.width = "100px";
    wrapper.style.height = "75px";
    wrapper.style.zIndex = "5";

    const img = document.createElement("img");

    img.src = fish.image;
    img.alt = name;
    img.className = "aquarium-fish";

    img.style.position = "relative";
    img.style.width = "100%";
    img.style.height = "100%";
    img.style.objectFit = "contain";
    img.style.pointerEvents = "none";

    wrapper.appendChild(img);

    const position = savedPosition || getRandomPosition(fish.zone);

    wrapper.style.left = position.x + "px";
    wrapper.style.top = position.y + "px";


    wrapper.addEventListener("click", function(e) {

        if (e.target.classList.contains("element-delete")) {
            return;
        }

        if (wrapper.dataset.dragged === "true") {

            wrapper.dataset.dragged = "false";

            return;

        }

        showFishInfo(name);

    });


    makeDraggable(wrapper);

    wrapper.addEventListener("mousedown", function() {
        wrapper.dataset.dragged = "false";
    });


    addDeleteButton(wrapper);

    aquarium.appendChild(wrapper);

    // Pokretanje plivanja
    startFishSwimming(wrapper);

    updateCounters();

}


/* izbor ribica */

document.querySelectorAll(".fish-option").forEach(function(button) {

    button.addEventListener("click", function() {

        const name = button.dataset.name;

        addFish(name);

    });

});


/* dodavanje biljaka i dekoracija */

function addDecoration(imageName, name, savedPosition = null) {

    const wrapper = document.createElement("div");

    wrapper.className = "aquarium-item decoration-item";
    wrapper.dataset.name = name;

    wrapper.style.position = "absolute";
    wrapper.style.width = "110px";
    wrapper.style.height = "120px";
    wrapper.style.zIndex = "4";

    const img = document.createElement("img");

    img.src = imageName;
    img.alt = name;
    img.className = "aquarium-decoration";

    img.style.position = "relative";
    img.style.width = "100%";
    img.style.height = "100%";
    img.style.objectFit = "contain";
    img.style.pointerEvents = "none";

    wrapper.appendChild(img);

    let position;

    if (savedPosition) {

        position = savedPosition;

    } else if (imageName.startsWith("biljka")) {

        position = {
            x: Math.random() * Math.max(0, aquarium.clientWidth - 120),
            y: aquarium.clientHeight - 160
        };

    } else {

        position = {
            x: Math.random() * Math.max(0, aquarium.clientWidth - 120),
            y: aquarium.clientHeight - 110
        };

    }

    wrapper.style.left = position.x + "px";
    wrapper.style.top = position.y + "px";

    makeDraggable(wrapper);

    addDeleteButton(wrapper);

    aquarium.appendChild(wrapper);

    updateCounters();

}


// Povezivanje dugmadi za dekoracije
document.querySelectorAll(".decoration-option").forEach(function(button) {

    button.addEventListener("click", function() {

        const image = button.dataset.image;
        const name = button.dataset.name;

        addDecoration(image, name);

    });

});


/* promjena boje vode */

waterSelect.addEventListener("change", function() {

    aquarium.style.backgroundImage =
        `linear-gradient(
            to bottom,
            rgba(5, 33, 59, 0.08),
            rgba(4, 28, 52, 0.15)
        ), url("${waterSelect.value}")`;

});


/* dan noc */

dayModeBtn.addEventListener("click", function() {

    currentMode = "day";

    aquarium.classList.remove("night-mode");

    dayModeBtn.classList.add("active");
    nightModeBtn.classList.remove("active");

});


nightModeBtn.addEventListener("click", function() {

    currentMode = "night";

    aquarium.classList.add("night-mode");

    nightModeBtn.classList.add("active");
    dayModeBtn.classList.remove("active");

});


/* svjetlo */

lightBtn.addEventListener("click", function() {

    lightIsOn = !lightIsOn;

    if (!lightIsOn) {

        aquarium.classList.add("light-off");

    } else {

        aquarium.classList.remove("light-off");

        if (currentMode === "night") {
            aquarium.classList.add("night-mode");
        } else {
            aquarium.classList.remove("night-mode");
        }

    }

});


/* mjehurici */

function createBubble() {

    const bubble = document.createElement("span");

    bubble.className = "bubble";

    const size = Math.random() * 12 + 5;

    bubble.style.width = size + "px";
    bubble.style.height = size + "px";

    bubble.style.left = Math.random() * 100 + "%";

    bubble.style.animationDuration =
        (Math.random() * 5 + 5) + "s";

    bubbleContainer.appendChild(bubble);

    setTimeout(function() {
        bubble.remove();
    }, 11000);

}


// Periodično stvaranje mjehurića
setInterval(createBubble, 600);

/* hrana */

feedBtn.addEventListener("click", function() {

    const fishes = aquarium.querySelectorAll(".fish-item");

    if (fishes.length === 0) {

        alert("Prvo dodaj nekoliko ribica u akvarijum!");

        return;

    }

    feedingTotal++;

    updateCounters();

    for (let i = 0; i < 12; i++) {

        const food = document.createElement("div");

        food.className = "food-particle";

        const img = document.createElement("img");

        img.src = "hrana.png";
        img.alt = "Hrana za ribice";

        img.style.width = "100%";
        img.style.height = "100%";

        food.appendChild(img);

        food.style.left =
            (Math.random() * (aquarium.clientWidth - 20)) + "px";

        food.style.top = "15px";

        aquarium.appendChild(food);

        const destination =
            Math.random() * (aquarium.clientHeight * 0.7);

        const animation = food.animate([

            { transform: "translateY(0)", opacity: 1 },

            {
                transform: `translateY(${destination}px)`,
                opacity: 0.2
            }

        ], {

            duration: 2500,
            easing: "ease-in",
            fill: "forwards"

        });

        animation.onfinish = function() {
            food.remove();
        };

    }

    alert("Ribice su nahranjene! 🐠");

});


/* cuvanje akvarijuma */

saveBtn.addEventListener("click", saveAquarium);

function saveAquarium() {

    const items = [];

    aquarium.querySelectorAll(".aquarium-item").forEach(function(item) {

        const isFish = item.classList.contains("fish-item");

        items.push({

            type: isFish ? "fish" : "decoration",

            name: item.dataset.name,

            left: item.style.left,
            top: item.style.top

        });

    });

    const aquariumData = {

        items: items,

        water: waterSelect.value,

        mode: currentMode,

        light: lightIsOn,

        feeding: feedingTotal

    };

    localStorage.setItem(
        "tropicalAquarium",
        JSON.stringify(aquariumData)
    );

    alert("Tvoj akvarijum je uspješno sačuvan!");

}


/* ucitavanje sacuvanog akvarijuma */

function loadAquarium() {

    const savedData = localStorage.getItem("tropicalAquarium");

    if (!savedData) {
        return;
    }

    try {

        const data = JSON.parse(savedData);

        aquarium.querySelectorAll(".aquarium-item").forEach(function(item) {
            item.remove();
        });

        waterSelect.value = data.water || "pozadina1.jpg";

        waterSelect.dispatchEvent(new Event("change"));

        currentMode = data.mode || "day";

        feedingTotal = data.feeding || 0;

        lightIsOn = data.light !== false;

        if (currentMode === "night") {

            aquarium.classList.add("night-mode");

            nightModeBtn.classList.add("active");
            dayModeBtn.classList.remove("active");

        } else {

            aquarium.classList.remove("night-mode");

            dayModeBtn.classList.add("active");
            nightModeBtn.classList.remove("active");

        }

        if (!lightIsOn) {
            aquarium.classList.add("light-off");
        } else {
            aquarium.classList.remove("light-off");
        }

        data.items.forEach(function(item) {

            const position = {

                x: parseFloat(item.left),
                y: parseFloat(item.top)

            };

            if (item.type === "fish") {

                addFish(item.name, position);

            } else {

                const image = findDecorationImage(item.name);

                if (image) {
                    addDecoration(image, item.name, position);
                }

            }

        });

        updateCounters();

    } catch (error) {

        console.error("Greška pri učitavanju akvarijuma:", error);

        alert("Sačuvani akvarijum nije moguće učitati.");

    }

}


// Pronalaženje slike dekoracije prema nazivu
function findDecorationImage(name) {

    const button = Array.from(
        document.querySelectorAll(".decoration-option")
    ).find(function(button) {

        return button.dataset.name === name;

    });

    return button ? button.dataset.image : null;

}


// Učitavanje sačuvanih podataka
loadAquarium();


/* ciscenje */

clearBtn.addEventListener("click", function() {

    const answer = confirm(
        "Da li sigurno želiš ukloniti sve ribice i dekoracije?"
    );

    if (!answer) {
        return;
    }

    aquarium.querySelectorAll(".aquarium-item").forEach(function(item) {
        item.remove();
    });

    localStorage.removeItem("tropicalAquarium");

    feedingTotal = 0;

    fishInfo.innerHTML = `
        <p>Klikni na ribicu u akvarijumu kako bi saznala više informacija o njoj.</p>
    `;

    updateCounters();

});


/* png */

pngBtn.addEventListener("click", saveAsPNG);

function saveAsPNG() {

    if (!window.html2canvas) {

        alert("Biblioteka za snimanje slike nije učitana.");

        return;

    }

    html2canvas(aquarium, {

        scale: 2,
        useCORS: true,
        backgroundColor: null

    }).then(function(canvas) {

        const link = document.createElement("a");

        link.download = "Moj_tropski_akvarijum.png";

        link.href = canvas.toDataURL("image/png");

        link.click();

    }).catch(function(error) {

        console.error(error);

        alert("Došlo je do greške prilikom snimanja slike.");

    });

}


/* pdf */

pdfBtn.addEventListener("click", saveAsPDF);

function saveAsPDF() {

    if (!window.html2canvas || !window.jspdf) {

        alert("Biblioteke za izradu PDF-a nisu učitane.");

        return;

    }

    html2canvas(aquarium, {

        scale: 2,
        useCORS: true,
        backgroundColor: null

    }).then(function(canvas) {

        const image = canvas.toDataURL("image/png");

        const { jsPDF } = window.jspdf;

        const pdf = new jsPDF("landscape", "mm", "a4");

        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();

        const ratio = Math.min(
            pageWidth / canvas.width,
            pageHeight / canvas.height
        );

        const width = canvas.width * ratio;
        const height = canvas.height * ratio;

        const x = (pageWidth - width) / 2;
        const y = (pageHeight - height) / 2;

        pdf.addImage(image, "PNG", x, y, width, height);

        pdf.save("Moj_tropski_akvarijum.pdf");

    }).catch(function(error) {

        console.error(error);

        alert("Došlo je do greške prilikom izrade PDF-a.");

    });

}


emailBtn.addEventListener("click", function() {

    emailModal.style.display = "block";

});


cancelEmailBtn.addEventListener("click", function() {

    emailModal.style.display = "none";

    emailInput.value = "";

});


sendEmailBtn.addEventListener("click", function() {

    const email = emailInput.value.trim();

    if (!emailInput.checkValidity() || email === "") {

        alert("Unesi ispravnu e-mail adresu.");

        return;

    }

    const subject = encodeURIComponent("Moj tropski akvarijum");

    const body = encodeURIComponent(
        "Pozdrav!\n\n" +
        "Želim podijeliti svoj tropski akvarijum s tobom.\n\n" +
        "Akvarijum možeš preuzeti kao PNG ili PDF i priložiti uz ovu poruku."
    );

    const mailtoLink =
        "mailto:" + email +
        "?subject=" + subject +
        "&body=" + body;

    window.location.href = mailtoLink;

    emailModal.style.display = "none";

    emailInput.value = "";

});


window.addEventListener("click", function(e) {

    if (e.target === emailModal) {

        emailModal.style.display = "none";

        emailInput.value = "";

    }

});


updateCounters();
