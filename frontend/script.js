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

    })    