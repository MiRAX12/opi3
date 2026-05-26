const LastIdInput = document.querySelector('input[id$="LastId"]');
const LastRInput = document.querySelector('input[id$="LastR"]');
const rInput = document.querySelector('input[id$="rValSlider_hinput"]');
const ctx = canvas.getContext("2d");
    const colorDefaultPlot = "rgba(156,192,214, 0.58)"
    const colorDefault = "rgba(156,192,214)"
    const colorChinaPlot = "rgba(247,223,46, 0.7)"
    const colorChina = "rgba(247,223,46)"
    let prevId
    let LastR= parseFloat(LastRInput.value);
    let prevR
    let LastId = parseInt(LastIdInput.value);
    let idCheckPoint
    let isNewDot = false

    const modeButton = document.getElementById("changeModeButton")
    let mode = "Default"

    function update(){
        prevId = LastId
        LastId += 1;
        prevR = LastR
        LastR=Number(rInput.value);
        isNewDot = true
    }

    function drawDots(radius) {
        if (prevR !== radius) idCheckPoint = LastId
        if (prevR !== radius && isNewDot) idCheckPoint = prevId
        const tbody = document.querySelector(".logTable tbody.ui-datatable-data");
            const rows = Array.from(tbody.querySelectorAll('tr'));
            if (rows.length >= 1) {
                for (const row of rows) {
                    if (row.cells.length < 7) {
                        continue;
                    }
                    const x = parseFloat(row.cells[1].innerText);
                    const y = parseFloat(row.cells[2].innerText);
                    const hitText = row.cells[4].innerText.trim();
                    const hit = hitText === "true";
                    const canvasX = x * 80 + 330
                    const canvasY = -(y * 80) + 330
                    const id = parseInt(row.cells[0].innerText);
                    console.log("id: " + id)
                    if (id > idCheckPoint) {
                        ctx.fillStyle = hit ? "green" : "red";
                    }
                    else ctx.fillStyle = "gray";

                    if (LastId < id) LastId = id;
                    if (prevR === undefined) {
                        ctx.fillStyle = "gray"
                        idCheckPoint = LastId
                    }
                    {
                        ctx.beginPath();
                        ctx.arc(canvasX, canvasY, 5, 0, 2 * Math.PI);
                        ctx.fill();
                    }
                }
            }
            isNewDot = false
        }


    function drawAxis(radius) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
// Ось X
        ctx.beginPath()
        ctx.moveTo(10, canvas.height / 2)
        ctx.lineTo(canvas.width - 10, canvas.height / 2)
        ctx.strokeStyle = mode === "Default" ? colorDefault : colorChina
        ctx.lineWidth = 2
        ctx.stroke()

// Ось Y
        ctx.beginPath()
        ctx.moveTo(canvas.width / 2, 10)
        ctx.lineTo(canvas.width / 2, canvas.height - 10)
        ctx.strokeStyle = mode === "Default" ? colorDefault : colorChina
        ctx.lineWidth = 2
        ctx.stroke()

        for (let i = 10; i <= canvas.width - 10;
             i += 40
        ) {
            // Рисуем засечки
            if (i < canvas.width - 10) {
                ctx.moveTo(i, canvas.height / 2 - 10)
                ctx.lineTo(i, canvas.height / 2 + 10)
                ctx.strokeStyle = mode === "Default" ? colorDefault : colorChina
                ctx.lineWidth = 2
                ctx.stroke()
            }
            // Рисуем стрелочку
            if (i === canvas.width - 10) {
                ctx.moveTo(i, canvas.height / 2)
                ctx.lineTo(i - 10, canvas.height / 2 - 10)
                ctx.moveTo(i, canvas.height / 2)
                ctx.lineTo(i - 10, canvas.height / 2 + 10)
                ctx.strokeStyle = mode === "Default" ? colorDefault : colorChina
                ctx.lineWidth = 2
                ctx.stroke()
            }
        }

        for (let i = canvas.height - 10; i >= 10; i -= 40) {
            // Рисуем засечки
            if (i > 10) {
                ctx.moveTo(canvas.width / 2 - 10, i)
                ctx.lineTo(canvas.width / 2 + 10, i)
                ctx.strokeStyle = mode === "Default" ? colorDefault : colorChina
                ctx.lineWidth = 2
                ctx.stroke()
            }
            // Рисуем стрелочку
            if (i === 10) {
                ctx.moveTo(canvas.width / 2, i)
                ctx.lineTo(canvas.width / 2 - 10, i + 10)
                ctx.moveTo(canvas.width / 2, i)
                ctx.lineTo(canvas.width / 2 + 10, i + 10)
                ctx.strokeStyle = mode === "Default" ? colorDefault : colorChina
                ctx.lineWidth = 2
                ctx.stroke()
            }
        }

        ctx.fillStyle = mode === "Default" ? colorDefault : colorChina
        ctx.font = "16px Arial"
        ctx.textBaseline = "middle"
        ctx.textAlign = "center"
// Буквы ось Х
        ctx.fillText("-3", 90, 310)
        ctx.fillText("-2.5", 130, 310)
        ctx.fillText("-2", 170, 310)
        ctx.fillText("-1.5", 210, 310)
        ctx.fillText("-1", 250, 310)
        ctx.fillText("1", 410, 310)
        ctx.fillText("1.5", 450, 310)
        ctx.fillText("2", 490, 310)
        ctx.fillText("2.5", 530, 310)
        ctx.fillText("3", 570, 310)
        ctx.fillText("x", 650, 310)

// Буквы ось Y
        ctx.fillText("y", 300, 10)
        ctx.fillText("3", 300, 90)
        ctx.fillText("2.5", 300, 130)
        ctx.fillText("2", 300, 170)
        ctx.fillText("1.5", 300, 210)
        ctx.fillText("1", 300, 250)
        ctx.fillText("-3", 300, 570)
        ctx.fillText("-2.5", 300, 530)
        ctx.fillText("-2", 300, 490)
        ctx.fillText("-1.5", 300, 450)
        ctx.fillText("-1", 300, 410)
        if (radius) {
            // Прямоугольник
            ctx.fillStyle = mode === "Default" ? colorDefaultPlot : colorChinaPlot
            ctx.fillRect(330, 330, -80 * radius / 2, -80 * radius)
            // Треугольник
            ctx.beginPath()
            ctx.moveTo(330, 330 + 80 * radius)
            ctx.lineTo(330 - 80 * radius / 2, 330)
            ctx.lineTo(330, 330)
            ctx.fill()
            // Четверть-окружность
            ctx.beginPath()
            ctx.arc(330, 330, 80 * radius, Math.PI / 2, 0, true)
            ctx.lineTo(330, 330)
            ctx.fill();
        }
        drawDots(radius)
    }

    drawAxis(Number(rInput.value))
    drawDots(Number(rInput.value))

    // modeButton.addEventListener("click", () => {
    //     mode === "Default" ? mode = "China" : mode = "Default"
    //     drawAxis()
    // });
    //
    //
    // function getClick(e) {
    //     const rect = canvas.getBoundingClientRect();
    //     const x = (e.clientX - rect.left - 330) / 80
    //     const y = -(e.clientY - rect.top - 330) / 80
    //     console.log('Координаты: ' + 'x: ' + x + 'y: ' + y)
    //     const map = new Map()
    //     map.set("x", x)
    //     map.set("y", y)
    //     return map
    // }
    //
    // function drawPoint(x, y, hit) {
    //     if (hit === "true") ctx.fillStyle = "#00CC66"
    //     else ctx.fillStyle = "#CC0000"
    //
    //     const canvasX = x * 80 + 330
    //     const canvasY = -(y * 80) + 330
    //     console.log("Пытаюсь тыкнуть: " + "x: " + canvasX + "y: " + canvasY)
    //     ctx.beginPath();
    //     ctx.arc(canvasX, canvasY, 5, 0, 2 * Math.PI);
    //     ctx.fill();
    // }


    canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = ((e.clientX - rect.left - 330) / 80).toFixed(4)
        const y = (-(e.clientY - rect.top - 330) / 80).toFixed(4)
        const rComma = rInput.value;
        const r = rComma.replace(',', '.')
        console.log('Координаты: ' + 'x: ' + x + 'y: ' + y + 'r: ' + r)
        const obj = {
            x: x,
            y: y,
            r: r,
        };
        fetch("http://localhost:8080/webapp/api/dot", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(obj),
            credentials: "include"
        })
            .then(response => {
                response.json().then(data => {
                    update()
                    updateTable();
                })
            })
    });











//
//

