
function otvoriAktivnost(event, stranica)
{
    if (event) {
        event.preventDefault();
    }

    document.getElementById("aktivnostiMeni").style.display = "none";

    document.getElementById("prikazAktivnosti").style.display = "block";

    document.body.classList.add("aktivnost-otvorena");

    document.getElementById("aktivnostFrame").src = stranica;
}


function povratakNaAktivnosti()
{
    document.getElementById("aktivnostFrame").src = "";

    document.getElementById("prikazAktivnosti").style.display = "none";

    document.getElementById("aktivnostiMeni").style.display = "block";

    document.body.classList.remove("aktivnost-otvorena");
}


/* AUTOMATSKO OTVARANJE AKTIVNOSTI IZ PADAJUCEG MENIJA */

document.addEventListener("DOMContentLoaded", function()
{
    const parametri = new URLSearchParams(window.location.search);

    const odabranaAktivnost = parametri.get("aktivnost");

    const aktivnosti = {
        bingo: "Bingo/bingo.html",
        kviz: "kviz/quiz.html",
        whiteboard: "Whiteboard/whiteboard.html",
        kanban: "Kanban/Kanban.html",
        visualboard: "VisualBoard/Visualboard.html",
        akvarijum: "Akvarijum/akvarijum.html"
    };

    if (aktivnosti[odabranaAktivnost]) {
        otvoriAktivnost(null, aktivnosti[odabranaAktivnost]);
    }
});
