//PATCH INNEN

const ALLAPOT_SORREND = ["UJ", "FOLYAMATBAN", "LEZART"];

function kovetkezoAllapot(jelenlegiAllapot) {
    const index = ALLAPOT_SORREND.indexOf(jelenlegiAllapot);
    if (index === -1 || index === ALLAPOT_SORREND.length - 1) {
        return ALLAPOT_SORREND[0];
    }
    return ALLAPOT_SORREND[index + 1];
}

function patchHibajegyAllapot(id, allapot, item, stateTd) {
    fetch(`http://localhost:8080/api/hibajegyek/${id}/allapot`, {
        method: "PATCH",
        headers: {
            "Accept": "application/json",
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ allapot })
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP hiba: ${response.status}`);
            }
            return response.json();
        })
        .then((modositottHibajegy) => {
            const ujErtek = modositottHibajegy.allapot ?? modositottHibajegy.state ?? allapot;
            if (item) {
                item.state = ujErtek;
                item.allapot = ujErtek;
            }
            if (stateTd) {
                stateTd.textContent = ujErtek;
            }
            console.log("Módosított hibajegy:", modositottHibajegy);
        })
        .catch((err) => {
            console.error("PATCH hiba:", err);
        });
}


//INNENTŐL GET
function hozzAdHibajegySor(item, tableBody) {
    const tr = document.createElement("tr");
    const list = [
        item.id,
        item.location,
        item.description,
        item.category,
        item.state ?? item.allapot
    ];

    let stateTd = null;

    list.forEach((value, index) => {
        const td = document.createElement("td");
        td.textContent = value ?? "";
        tr.appendChild(td);

        if (index === 4) {
            stateTd = td;
        }
    });

    const gomb = document.createElement("button");
    gomb.textContent = "Következő állapot";

    gomb.addEventListener("click", () => {
        const aktualis = item.state ?? item.allapot;
        const kovetkezo = kovetkezoAllapot(aktualis);
        patchHibajegyAllapot(item.id, kovetkezo, item, stateTd);
    });

    const gombTd = document.createElement("td");
    gombTd.appendChild(gomb);
    tr.appendChild(gombTd);

    tableBody.appendChild(tr);
}

window.addEventListener("DOMContentLoaded", () => {
    fetch("http://localhost:8080/api/hibajegyek", { method: "GET" })
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP hiba: ${response.status}`);
            }
            return response.json();
        })
        .then((responseArray) => {
            const items = Array.isArray(responseArray) ? responseArray : [responseArray];
            const tableBody = document.getElementById("hibajegyek-lista");

            items.forEach((errorNote) => {
                hozzAdHibajegySor(errorNote, tableBody);
            });

            console.log("Betöltött hibajegyek:", items);
        })
        .catch((err) => {
            console.error("GET hiba:", err);
        });
});