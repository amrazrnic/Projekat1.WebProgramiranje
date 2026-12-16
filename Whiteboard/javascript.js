

const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

const colorPicker = document.getElementById("colorPicker");
const brushSize = document.getElementById("brushSize");

const clearBtn = document.getElementById("clearBtn");
const saveBtn = document.getElementById("saveBtn");
const pdfBtn = document.getElementById("pdfBtn");
const eraserBtn = document.getElementById("eraserBtn");
const emailBtn = document.getElementById("emailBtn");

const emailModal = document.getElementById("emailModal");
const emailInput = document.getElementById("emailInput");
const sendEmailBtn = document.getElementById("sendEmailBtn");
const cancelEmailBtn = document.getElementById("cancelEmailBtn");


let drawing = false;
let currentColor = colorPicker.value;
let isErasing = false;


/* funkcija crtanja */

function startDraw(e) {
    drawing = true;
    draw(e);
}

function endDraw() {
    drawing = false;
    ctx.beginPath();
}

function draw(e) {
    if (!drawing) return;

    const rect = canvas.getBoundingClientRect();

    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const clientX = e.clientX || e.touches?.[0]?.clientX;
    const clientY = e.clientY || e.touches?.[0]?.clientY;

    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    ctx.lineWidth = brushSize.value;
    ctx.lineCap = "round";
    ctx.strokeStyle = isErasing ? "#FFFFFF" : currentColor;

    ctx.lineTo(x, y);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x, y);
}


canvas.addEventListener("mousedown", startDraw);
canvas.addEventListener("mouseup", endDraw);
canvas.addEventListener("mousemove", draw);

canvas.addEventListener("mouseleave", endDraw);



canvas.addEventListener("touchstart", startDraw);

canvas.addEventListener("touchmove", (e) => {
    draw(e);
    e.preventDefault();
}, { passive: false });

canvas.addEventListener("touchend", endDraw);



colorPicker.addEventListener("input", () => {
    currentColor = colorPicker.value;
    isErasing = false;
    eraserBtn.textContent = "Briši";
});

eraserBtn.addEventListener("click", () => {
    isErasing = !isErasing;

    eraserBtn.textContent = isErasing ? "Piši" : "Briši";
});

clearBtn.addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});


/* snimanje koa png */

saveBtn.addEventListener("click", () => {

    const image = canvas.toDataURL("image/png");

    const link = document.createElement("a");

    link.href = image;
    link.download = "moj_crtez.png";

    link.click();
});


/* snimanje kao pdf */

pdfBtn.addEventListener("click", () => {

    if (!window.jspdf) {
        alert("Biblioteka za izradu PDF-a nije učitana.");
        return;
    }

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4"
    });

    const image = canvas.toDataURL("image/png");

    const sirinaStranice = 277;
    const visinaStranice = 190;

    const odnos = Math.min(
        sirinaStranice / canvas.width,
        visinaStranice / canvas.height
    );

    const novaSirina = canvas.width * odnos;
    const novaVisina = canvas.height * odnos;

    const x = (297 - novaSirina) / 2;
    const y = (210 - novaVisina) / 2;

    pdf.addImage(
        image,
        "PNG",
        x,
        y,
        novaSirina,
        novaVisina
    );

    pdf.save("moj_crtez.pdf");
});


/* otvoranje email prozora */

emailBtn.addEventListener("click", () => {

    emailModal.style.display = "flex";
    emailInput.value = "";
    emailInput.focus();

});


/* zatvaranje email prozora */

cancelEmailBtn.addEventListener("click", () => {

    emailModal.style.display = "none";

    emailInput.value = "";

});


/* slanje emaila */

sendEmailBtn.addEventListener("click", () => {

    const email = emailInput.value.trim();

    if (email === "") {
        alert("Molimo unesite e-mail adresu.");
        emailInput.focus();
        return;
    }

    const provjeraEmaila =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!provjeraEmaila.test(email)) {
        alert("Unesite ispravnu e-mail adresu.");
        emailInput.focus();
        return;
    }

    const subject = "Crtež sa Interaktivnog Whiteboarda";

    const body =
        "Zdravo,\n\n" +
        "Šaljem ti crtež izrađen pomoću Interaktivnog Whiteboarda.\n\n" +
        "Ako želiš poslati sam crtež kao prilog, " +
        "prethodno ga sačuvaj kao PNG ili PDF i dodaj u ovu poruku.\n\n" +
        "Pozdrav!";

    const mailtoLink =
        "mailto:" + encodeURIComponent(email) +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

    window.location.href = mailtoLink;

    emailModal.style.display = "none";

    emailInput.value = "";

});


emailModal.addEventListener("click", (e) => {

    if (e.target === emailModal) {
        emailModal.style.display = "none";
        emailInput.value = "";
    }

});
