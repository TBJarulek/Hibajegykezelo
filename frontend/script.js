function createHibajegy(errorNote) {
  const hibaJegy = {
    location: errorNote.location,
    description: errorNote.description,
    category: { name: errorNote.category }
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
      console.log("Sikeres mentés:", json);

      const tableBody = document.getElementById("hibajegyek-lista");

      let list = [
        json.id,
        json.location,
        json.description,
        json.category.name,
        json.state.name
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
    })
    .catch((err) => {
      console.error("POST hiba:", err);
    });
}

window.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("hibajegy-urlap");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const location = document.getElementById("location-input").value.trim();
    const category = document.getElementById("category-select").value;
    const description = document.getElementById("description-textarea").value.trim();

    if (!location || !description) {
      alert("Minden mező kitöltése kötelező!");
      return;
    }

    if (description.length < 10 || description.length > 200) {

      alert("A hiba leírásának 10-200 karakter között kell lennie!");

    } else {

      createHibajegy({
        location,
        category,
        description,
        state: "UJ"
      });

      window.location.href = "index.html";

    }
  });
});