const rInput = document.getElementById("j_idt6:rValSlider_hinput");
const xInput = document.getElementById("j_idt6:xVal_input");
const yInput = document.getElementById("j_idt6:yValSlider_hinput");
const canvas = document.getElementById("canvas")
    const ctx = canvas.getContext("2d");
    const colorDefaultPlot = "rgba(156,192,214, 0.58)"
    const colorDefault = "rgba(156,192,214)"
    const colorChinaPlot = "rgba(247,223,46, 0.7)"
    const colorChina = "rgba(247,223,46)"

    const modeButton = document.getElementById("changeModeButton")
    let mode = "Default"

function renewFields(x, y, r) {
        console.log(rInput)
    if (xInput && yInput && rInput) {
        xInput.value = x;
        yInput.value = y;
        rInput.value = r;
        console.log(rInput);
    }
}

    function drawDots() {
        const tbody = document.querySelector(".logTable tbody");
        const rows = Array.from(tbody.rows);
        if (rows.length > 1) {
            for (const row of rows) {
                const x = parseFloat(row.cells[1].innerText);
                const y = parseFloat(row.cells[2].innerText);
                const r = parseFloat(row.cells[3].innerText)
                const hitText = row.cells[4].innerText.trim();

                const hit = hitText === "true";
                const canvasX = x * 80 + 330
                const canvasY = -(y * 80) + 330
                {
                    ctx.fillStyle = hit ? "green" : "red";
                    ctx.beginPath();
                    ctx.arc(canvasX, canvasY, 5, 0, 2 * Math.PI);
                    ctx.fill();
                }
            }
        }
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
        drawDots()
    }

    drawAxis(Number(rInput.value))
    drawDots()

    modeButton.addEventListener("click", () => {
        mode === "Default" ? mode = "China" : mode = "Default"
        drawAxis()
    });


    function getClick(e) {
        const rect = canvas.getBoundingClientRect();
        const x = (e.clientX - rect.left - 330) / 80
        const y = -(e.clientY - rect.top - 330) / 80
        console.log('Координаты: ' + 'x: ' + x + 'y: ' + y)
        const map = new Map()
        map.set("x", x)
        map.set("y", y)
        return map
    }

    function drawPoint(x, y, hit) {
        if (hit === "true") ctx.fillStyle = "#00CC66"
        else ctx.fillStyle = "#CC0000"

        const canvasX = x * 80 + 330
        const canvasY = -(y * 80) + 330
        console.log("Пытаюсь тыкнуть: " + "x: " + canvasX + "y: " + canvasY)
        ctx.beginPath();
        ctx.arc(canvasX, canvasY, 5, 0, 2 * Math.PI);
        ctx.fill();
    }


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
                    updateTable();
                })
            })
    });











//
//

