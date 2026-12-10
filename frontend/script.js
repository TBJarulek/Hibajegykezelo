//A POST INNENTŐL VAN
function createHibajegy(errorNote) {
  const hibaJegy = {
    id: errorNote.id,
    location: errorNote.location,
    description: errorNote.description,
    category: errorNote.category,
    state: errorNote.state
  };

  fetch("http://localhost:8080/api/hibajegyek", {
    method: "POST",
    headers: {
      "Accept": "application/json",
      "Content-Type": "application/json"
    },
    body: JSON.stringify(hibaJegy)
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP hiba: ${response.status}`);
      }
      return response.json();
    })
    .then((json) => {
      const items = Array.isArray(json) ? json : [json];
      const tableBody = document.getElementById("hibajegyek-lista");

      items.forEach((item) => {
        const tr = document.createElement("tr");
        const list = [
          item.id,
          item.location,
          item.description,
          item.category,
          item.state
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
      });

      console.log("Sikeres mentés:", json);
    })
    .catch((err) => {
      console.error("Hiba:", err);
    });
}
