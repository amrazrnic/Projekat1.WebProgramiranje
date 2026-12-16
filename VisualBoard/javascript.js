
/* odabir glavnih elemenata */

const board = document.getElementById("board");

const addNoteBtn = document.getElementById("addNoteBtn");
const addGoalBtn = document.getElementById("addGoalBtn");
const addImageBtn = document.getElementById("addImageBtn");
const addQuoteBtn = document.getElementById("addQuoteBtn");
const addStickerBtn = document.getElementById("addStickerBtn");

const saveBtn = document.getElementById("saveBtn");
const pdfBtn = document.getElementById("pdfBtn");
const emailBtn = document.getElementById("emailBtn");
const clearBtn = document.getElementById("clearBtn");

const emailModal = document.getElementById("emailModal");
const emailInput = document.getElementById("emailInput");
const sendEmailBtn = document.getElementById("sendEmailBtn");
const cancelEmailBtn = document.getElementById("cancelEmailBtn");


/* boje, slike i citati */

const colors = [
    "color1", "color2", "color3",
    "color4", "color5", "color6"
];

const sampleImages = [
    "slika1.png",
    "slika2.png",
    "slika3.png",
    "slika4.png",
	"slika5.png",
	"slika6.png",
	"slika7.png"
];

const sampleQuotes = [
    "Vjeruj u sebe i svoje mogućnosti!",
    "Mali koraci vode do velikih ciljeva.",
    "Nikada ne prestaj učiti i napredovati.",
    "Tvoj trud danas je tvoj uspjeh sutra.",
    "Sve počinje jednom idejom.",
    "Ne odustaj od svojih snova!"
];

const stickers = [
    "⭐", "💗", "🌸", "✨", "🌈",
    "🦋", "🌻", "☁️", "🎀", "🌷"
];


/* nasumicna pozicija */

function randomPosition() {

    const maxX = Math.max(0, board.clientWidth - 220);
    const maxY = Math.max(0, board.clientHeight - 150);

    return {
        left: Math.random() * maxX,
        top: Math.random() * maxY
    };
}


/* povlacenje i brisanje el. */

function makeDraggable(el) {

    let startX;
    let startY;
    let offsetX;
    let offsetY;
    let dragging = false;

    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "×";
    deleteBtn.className = "delete-btn";
    deleteBtn.type = "button";

    el.appendChild(deleteBtn);

    // Brisanje pojedinačnog elementa
    deleteBtn.addEventListener("click", function(e) {

        e.stopPropagation();
        el.remove();

    });

    // Početak povlačenja
    el.addEventListener("mousedown", dragStart);

    function dragStart(e) {

        if (e.target === deleteBtn || e.button !== 0) {
            return;
        }

        startX = e.clientX;
        startY = e.clientY;

        offsetX = e.clientX - el.offsetLeft;
        offsetY = e.clientY - el.offsetTop;

        dragging = false;

        document.addEventListener("mousemove", drag);
        document.addEventListener("mouseup", dragEnd);
    }

    // Pomjeranje elementa
    function drag(e) {

        const moveX = e.clientX - startX;
        const moveY = e.clientY - startY;

        // Povlačenje počinje tek kada se miš dovoljno pomjeri.
        // Običan klik zato omogućava postavljanje kursora za pisanje.
        if (!dragging) {

            if (Math.abs(moveX) < 5 && Math.abs(moveY) < 5) {
                return;
            }

            dragging = true;

        }

        e.preventDefault();

        const maxLeft = board.clientWidth - el.offsetWidth;
        const maxTop = board.clientHeight - el.offsetHeight;

        let newLeft = e.clientX - offsetX;
        let newTop = e.clientY - offsetY;

        newLeft = Math.max(0, Math.min(newLeft, maxLeft));
        newTop = Math.max(0, Math.min(newTop, maxTop));

        el.style.left = newLeft + "px";
        el.style.top = newTop + "px";
    }

    // Završetak povlačenja
    function dragEnd() {

        document.removeEventListener("mousemove", drag);
        document.removeEventListener("mouseup", dragEnd);

        dragging = false;
    }
}


/* biljeske */

addNoteBtn.addEventListener("click", function() {

    const note = document.createElement("div");

    note.className = "note " +
        colors[Math.floor(Math.random() * colors.length)];

    note.contentEditable = "true";
    note.textContent = "Napiši svoju ideju...";

    const position = randomPosition();

    note.style.left = position.left + "px";
    note.style.top = position.top + "px";

    makeDraggable(note);

    board.appendChild(note);

});


/* cilj */

addGoalBtn.addEventListener("click", function() {

    const goal = document.createElement("div");

    goal.className = "goal";
    goal.contentEditable = "true";
    goal.textContent = "Moj cilj: napiši šta želiš ostvariti...";

    const position = randomPosition();

    goal.style.left = position.left + "px";
    goal.style.top = position.top + "px";

    makeDraggable(goal);

    board.appendChild(goal);

});


/* slike */

addImageBtn.addEventListener("click", function() {

    const div = document.createElement("div");

    div.className = "pinned-img";

    const position = randomPosition();

    div.style.left = position.left + "px";
    div.style.top = position.top + "px";

    const img = document.createElement("img");

    img.src = sampleImages[
        Math.floor(Math.random() * sampleImages.length)
    ];

    img.alt = "Inspirativna slika";

    img.onerror = function() {

        alert("Slika nije pronađena. Provjeri naziv i lokaciju slike.");
        div.remove();

    };

    div.appendChild(img);

    makeDraggable(div);

    board.appendChild(div);

});


/* citati */

addQuoteBtn.addEventListener("click", function() {

    const quote = document.createElement("div");

    quote.className = "quote";

    quote.textContent = sampleQuotes[
        Math.floor(Math.random() * sampleQuotes.length)
    ];

    quote.contentEditable = "true";

    const position = randomPosition();

    quote.style.left = position.left + "px";
    quote.style.top = position.top + "px";

    makeDraggable(quote);

    board.appendChild(quote);

});


/* ukrasi */

addStickerBtn.addEventListener("click", function() {

    const sticker = document.createElement("div");

    sticker.className = "sticker";

    sticker.textContent = stickers[
        Math.floor(Math.random() * stickers.length)
    ];

    const position = randomPosition();

    sticker.style.left = position.left + "px";
    sticker.style.top = position.top + "px";

    makeDraggable(sticker);

    board.appendChild(sticker);

});


/* cuvanje vb */

saveBtn.addEventListener("click", saveBoard);

function saveBoard() {

    const items = [];

    document.querySelectorAll("#board > div").forEach(function(el) {

        const clone = el.cloneNode(true);

        const deleteButton = clone.querySelector(".delete-btn");

        if (deleteButton) {
            deleteButton.remove();
        }

        items.push({

            className: el.className,
            html: clone.innerHTML,
            left: el.style.left,
            top: el.style.top

        });

    });

    localStorage.setItem(
        "visionBoardItems",
        JSON.stringify(items)
    );

    alert("Tvoja Vision Board ploča je uspješno sačuvana!");

}


/* ucitavanje sacuvanog vb */

function loadBoard() {

    const data = localStorage.getItem("visionBoardItems");

    if (!data) {
        return;
    }

    try {

        const items = JSON.parse(data);

        items.forEach(function(item) {

            const div = document.createElement("div");

            div.className = item.className;
            div.style.left = item.left;
            div.style.top = item.top;
            div.innerHTML = item.html;

            if (
                div.classList.contains("note") ||
                div.classList.contains("goal") ||
                div.classList.contains("quote")
            ) {
                div.contentEditable = "true";
            }

            makeDraggable(div);

            board.appendChild(div);

        });

    } catch (error) {

        console.error("Greška pri učitavanju:", error);

        alert("Sačuvani podaci nisu mogli biti učitani.");

    }

}

loadBoard();


/* ciscenje ploce */

clearBtn.addEventListener("click", function() {

    if (confirm("Da li sigurno želiš očistiti cijelu ploču?")) {

        board.innerHTML = "";

        localStorage.removeItem("visionBoardItems");

    }

});


/* pdf */

pdfBtn.addEventListener("click", saveAsPDF);

function saveAsPDF() {

    if (!window.html2canvas || !window.jspdf) {

        alert("Biblioteke za izradu PDF-a nisu učitane.");
        return;

    }

    html2canvas(board, {

        scale: 2,
        backgroundColor: null,
        useCORS: true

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

        pdf.save("My_Vision_Board.pdf");

    }).catch(function(error) {

        console.error(error);

        alert("Došlo je do greške prilikom izrade PDF-a.");

    });

}


/* otvaranje email poruka */

emailBtn.addEventListener("click", function() {

    emailModal.style.display = "block";

});


/* ponistavanje email  */

cancelEmailBtn.addEventListener("click", function() {

    emailModal.style.display = "none";
    emailInput.value = "";

});


/* slanje email */

sendEmailBtn.addEventListener("click", function() {

    const email = emailInput.value.trim();

    if (!emailInput.checkValidity() || email === "") {

        alert("Unesi ispravnu e-mail adresu.");
        return;

    }

    const subject = encodeURIComponent("Moj Vision Board");

    const body = encodeURIComponent(
        "Pozdrav!\n\n" +
        "Želim podijeliti svoj Vision Board s tobom.\n\n" +
        "Preuzmi svoj Vision Board kao PDF i priloži ga uz ovu poruku."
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
