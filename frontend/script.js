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