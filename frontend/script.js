//GET INNENTŐL KEZDŐDIK
fetch("http://localhost:8080/api/hibajegyek", {method:"GET"})
    .then(response => {

        if(!response.ok) {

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

        });

    })
    
//POST INNENTŐL KEZDŐDIK
const hibaJegy = {

    id: errorNote.id,
    location: errorNote.location,
    description: errorNote.description,
    category: errorNote.category,
    state: errorNote.state

}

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

    items.forEach((errorNote) => {
      const tr = document.createElement("tr");
      const list = [
        errorNote.id,
        errorNote.location,
        errorNote.description,
        errorNote.category,
        errorNote.state
      ];

      list.forEach((value) => {
        const td = document.createElement("td");
        td.textContent = value ?? "";
        tr.appendChild(td);
      });

      tableBody.appendChild(tr);
    });

    console.log("Sikeres mentés:", data);
  })
  .catch((err) => {
    console.error("Hiba:", err);
  });



//PATCH INNENTŐL KEZDŐDIK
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
    console.log("Módosított hibajegy:", modositottHibajegy);
  })
  .catch((err) => {
    console.error("Hiba:", err);
  });
