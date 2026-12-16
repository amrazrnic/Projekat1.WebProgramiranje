
const modal = document.getElementById("taskModal");
const taskInput = document.getElementById("taskInput");

const clearModal = document.getElementById("clearModal");

const emailModal = document.getElementById("emailModal");
const emailInput = document.getElementById("emailInput");

const kanbanBoard = document.getElementById("kanbanBoard");


document.getElementById("addTaskBtn").addEventListener("click", () => {
    modal.style.display = "block";
    taskInput.value = "";
    taskInput.focus();
});


document.getElementById("modalAdd").addEventListener("click", () => {

    let text = taskInput.value.trim();

    if (text === "") {
        alert("Unesite naziv zadatka.");
        taskInput.focus();
        return;
    }

    const task = createTask(text);

    document.querySelector('[data-status="todo"] .taskList')
        .appendChild(task);

    modal.style.display = "none";
});



document.getElementById("modalCancel").addEventListener("click", () => {
    modal.style.display = "none";
});



function createTask(text) {

    const task = document.createElement("div");

    task.classList.add("task");
    task.textContent = text;

    task.draggable = true;

    task.addEventListener("dragstart", () => {
        task.classList.add("dragging");
    });

    task.addEventListener("dragend", () => {
        task.classList.remove("dragging");
    });

    return task;
}


document.querySelectorAll(".taskList").forEach(list => {

    list.addEventListener("dragover", e => {

        e.preventDefault();

        const dragging = document.querySelector(".dragging");

        if (dragging) {
            list.appendChild(dragging);
        }

    });

});


document.getElementById("clearBoardBtn").addEventListener("click", () => {
    clearModal.style.display = "block";
});



document.getElementById("clearYes").addEventListener("click", () => {

    document.querySelectorAll(".taskList").forEach(list => {
        list.innerHTML = "";
    });

    clearModal.style.display = "none";

});


document.getElementById("clearNo").addEventListener("click", () => {
    clearModal.style.display = "none";
});



document.getElementById("saveBoardBtn").addEventListener("click", async () => {

    if (typeof html2canvas === "undefined") {
        alert("Biblioteka za snimanje slike nije učitana.");
        return;
    }

    try {

        const canvas = await html2canvas(kanbanBoard, {
            backgroundColor: "#FFFFFF",
            scale: 2
        });

        const link = document.createElement("a");

        link.download = "kanban_board.png";
        link.href = canvas.toDataURL("image/png");

        link.click();

    } catch (error) {

        alert("Došlo je do greške prilikom snimanja PNG slike.");

        console.error(error);
    }

});


document.getElementById("pdfBoardBtn").addEventListener("click", async () => {

    if (typeof html2canvas === "undefined" || !window.jspdf) {
        alert("Biblioteke za izradu PDF dokumenta nisu učitane.");
        return;
    }

    try {

        const canvas = await html2canvas(kanbanBoard, {
            backgroundColor: "#FFFFFF",
            scale: 2
        });

        const image = canvas.toDataURL("image/png");

        const { jsPDF } = window.jspdf;

        const pdf = new jsPDF({
            orientation: "landscape",
            unit: "mm",
            format: "a4"
        });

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

        pdf.save("kanban_board.pdf");

    } catch (error) {

        alert("Došlo je do greške prilikom izrade PDF dokumenta.");

        console.error(error);
    }

});


document.getElementById("emailBoardBtn").addEventListener("click", () => {

    emailModal.style.display = "block";

    emailInput.value = "";
    emailInput.focus();

});


document.getElementById("cancelEmailBtn").addEventListener("click", () => {

    emailModal.style.display = "none";

    emailInput.value = "";

});


document.getElementById("sendEmailBtn").addEventListener("click", () => {

    const email = emailInput.value.trim();

    if (email === "") {

        alert("Molimo unesite e-mail adresu.");

        emailInput.focus();

        return;
    }

    const provjeraEmaila = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!provjeraEmaila.test(email)) {

        alert("Unesite ispravnu e-mail adresu.");

        emailInput.focus();

        return;
    }

    const subject = "Kanban ploča";

    const body =
        "Zdravo,\n\n" +
        "Šaljem ti svoju Kanban ploču izrađenu u Student Fun Zone.\n\n" +
        "Ako želiš poslati samu ploču kao prilog, " +
        "prethodno je sačuvaj kao PNG ili PDF i dodaj u ovu poruku.\n\n" +
        "Pozdrav!";

    const mailtoLink =
        "mailto:" + encodeURIComponent(email) +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

    emailModal.style.display = "none";

    emailInput.value = "";

    window.location.href = mailtoLink;

});



window.addEventListener("click", e => {

    if (e.target === modal) {
        modal.style.display = "none";
    }

    if (e.target === clearModal) {
        clearModal.style.display = "none";
    }

    if (e.target === emailModal) {
        emailModal.style.display = "none";
        emailInput.value = "";
    }

});

