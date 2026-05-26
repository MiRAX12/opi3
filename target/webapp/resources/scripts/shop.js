document.addEventListener('DOMContentLoaded', () => {
    const openShop = document.getElementById("openShop");

    const closeShop = document.getElementById("shop_close");
    const shop = document.getElementById("shop");
    const message = "Привет, сахарок широкие глаза! Что будешь брать в этот раз?"
    const greeting = document.getElementById("greeting");
    const shopGuy = document.getElementById("ShopGuy")
    let i = 0;
    let timeout;

    openShop.addEventListener("click", () => {
        shop.classList.add("active");
        i = 0
        clearTimeout(timeout)
        timeout = setTimeout(printGreeting, 500)
        shopGuy.play()

    })

    closeShop.addEventListener("click", () =>
    {
        shop.classList.remove("active");
    })

    function printGreeting() {
        if (i++ < message.length) {
            greeting.textContent = message.substring(0, i);
        }
        timeout = setTimeout(printGreeting, 40);
    }
})
