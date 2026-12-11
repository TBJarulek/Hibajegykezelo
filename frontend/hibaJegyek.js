//PATCH INNEN
//const ALLAPOT_SORREND = ["UJ", "FOLYAMATBAN", "MEGOLDVA"];

function patchHibajegyAllapot(id) {

  const selectedRow = document.getElementById(`${id}`);
  const currentState = selectedRow.children[4].textContent.trim();

  if (currentState !== "MEGOLDVA") {

    fetch(`http://localhost:8080/api/hibajegyek/${id}/allapot`, {
      method: "PATCH",
      headers: {
        "Accept": "application/json",
        "Content-Type": "application/json"
      }
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP hiba: ${response.status}`);
        }
        return response.json();
      })
      .then((response) => {

        selectedRow.children[4].textContent = response.state;

      })
      .catch((err) => {
        console.error("PATCH hiba:", err);
      });

  } else {

    alert(`"${id}" azonosítójú hiba már megoldódott!`)

  }


}


// GET INNENTŐL KEZDŐDIK
window.onload = (event) => {
  fetch("http://localhost:8080/api/hibajegyek", { method: "GET" })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP hiba: ${response.status}`);
      }
      return response.json();
    })
    .then((responseArray) => {
      const tableBody = document.getElementById("hibajegyek-lista");

      responseArray.forEach((errorNote) => {
        let list = [
          errorNote.id,
          errorNote.location,
          errorNote.description,
          errorNote.category,
          errorNote.state
        ];

        const tr = document.createElement("tr");
        tr.id = list[0];

        tr.append(
          ...list.map((e) => {
            const td = document.createElement("td");

            td.textContent = e;
            return td;
          })
        );

        const td = document.createElement("td");
        const button = document.createElement("button");

        button.id = `btn-${list[0]}`;
        button.textContent = "Következő állapot";
        button.classList.add("btn", "btn-primary");

        button.addEventListener("click", () => {
          patchHibajegyAllapot(list[0]);
        });

        td.append(button);
        tr.append(td);

        tableBody.appendChild(tr);
      });

      console.log(responseArray);
    })
    .catch((err) => {
      console.error("Hiba:", err);
    });
};