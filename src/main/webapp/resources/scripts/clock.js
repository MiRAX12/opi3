
function updateClock() {
    const timeString = document.querySelector("input[id$=serverTimeUTC]");
    // Проверяем, что элемент найден, прежде чем читать 'value'
    if (!timeString) {
        console.error("Error: Element with ID ending in 'serverTimeUTC' not found.");
        return; // Прерываем выполнение, чтобы избежать ошибки
    }

    const localDate = new Date(timeString.value);
    const options = {
        hour: '2-digit', minute: '2-digit', second: '2-digit',
        day: '2-digit', month: '2-digit', year: 'numeric'
    };
    document.getElementById("j_idt7:clientTimeOutput").innerText
        = localDate.toLocaleString(undefined, options);
}
updateClock();