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
      console.log("Sikeres mentés:", json);
      window.location.href = "index.html";
    })
    .catch((err) => {
      console.error("POST hiba:", err);
    });
}

window.addEventListener("DOMContentLoaded", () => {
  const bekuldesGomb = document.getElementById("bekuldes-gomb");
  if (!bekuldesGomb) return;

  bekuldesGomb.addEventListener("click", (event) => {
    event.preventDefault();

    const errorNote = {
      location: document.getElementById("location-input").value,
      category: document.getElementById("category-select").value,
      description: document.getElementById("description-textarea").value,
      state: "UJ"
    };

    createHibajegy(errorNote);
  });
});