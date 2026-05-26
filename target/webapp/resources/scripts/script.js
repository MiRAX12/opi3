export async function checkHit(xVal, yVal, rVal) {
    const urlParams = new URLSearchParams({"xVal": xVal, "yVal": yVal, "rVal": rVal});

    const response = await fetch("http://localhost:8080/web1_main_war_exploded/controller?" + urlParams, {
        method: "GET",
    }).then(response => response.text()).then(result => {
        const tbody = document.getElementById("tbody")
        while (tbody.rows.length) {
            tbody.deleteRow(0);
        }
        tbody.insertAdjacentHTML("afterbegin", result);
    })
}





