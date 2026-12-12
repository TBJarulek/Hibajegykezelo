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

        selectedRow.children[4].textContent = response.state.name;

        errorNotes.forEach((errorNote) => {

          if(errorNote.id === id) {

            errorNote.state.name = response.state.name;

          }

        });

      })
      .catch((err) => {
        console.error("PATCH hiba:", err);
      });

  } else {

    alert(`"${id}" azonosítójú hiba már megoldódott!`)

  }


}

let errorNotes = [];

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

        errorNotes.push(errorNote);

        let list = [
          errorNote.id,
          errorNote.location,
          errorNote.description,
          errorNote.category.name,
          errorNote.state.name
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
      console.log(errorNotes);
    })
    .catch((err) => {
      console.error("Hiba:", err);
    });
};

function filterErrorNotes() {

  let filteredList = [];

  const selected = document.getElementById("allapot-szuro").value;

  selected === "OSSZES" ? filteredList = errorNotes : filteredList = errorNotes.filter((object) => object.state.name === selected);

  const tableBody = document.getElementById("hibajegyek-lista");
  tableBody.innerHTML = null;

  console.log(filteredList);

  filteredList.forEach((errorNote) => {

    let list = [
      errorNote.id,
      errorNote.location,
      errorNote.description,
      errorNote.category.name,
      errorNote.state.name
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

}