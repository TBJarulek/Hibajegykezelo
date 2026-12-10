//GET INNENTŐL KEZDŐDIK
window.onload = (event) => {
    fetch("http://localhost:8080/api/hibajegyek", { method: "GET" })
        .then(response => {

            if (!response.ok) {

                throw new Error

            }

            return response.json();

        })
        .then(json => {

            const responseArray = JSON.parse(json)

            return responseArray;

        })
        .then(responseArray => {

            const tableBody = document.getElementById("hibajegyek-lista")

            responseArray.forEach(errorNote => {

                let list = [errorNote.id, errorNote.location, errorNote.description, errorNote.category, errorNote.state];

                const tr = document.createElement("tr");

                tr.append(...list.map(e => {
                    const td = document.createElement("td");
                    td.textContent = e;
                    return td;
                }));

                tableBody.appendChild(tr)
                console.log(responseArray)

            });

        })

}


//PATCH INNENTŐL VAN
const ALLAPOT_SORREND = ["UJ", "FOLYAMATBAN", "LEZART"];

function kovetkezoAllapot(jelenlegiAllapot) {
    const index = ALLAPOT_SORREND.indexOf(jelenlegiAllapot);
    if (index === -1) {
        return ALLAPOT_SORREND[0];
    }
    if (index === ALLAPOT_SORREND.length - 1) {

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
            console.error("Hiba:", err);
        });
}