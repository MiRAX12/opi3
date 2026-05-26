    const modeButton = document.getElementById("changeModeButton")
    const soundMuteButton = document.getElementById("muteButton")
    const styleChina = document.getElementById("china")
    const styleNormal = document.getElementById("normal")
    const video = document.getElementById("videoChina")
    const shopGuy = document.getElementById("ShopGuy")

    export function changeMode(){
        if (styleChina.disabled){
            video.muted = false
            var url = location.origin + "/resources/images/flagRussia.png"
            modeButton.style.backgroundImage = "url('" + url + "')"
            styleNormal.disabled = true
            styleChina.disabled = false
            video.hidden = false
            video.loop = true;
            video.play()
            shopGuy.play()
        }
        else {
            var url = location.origin + "/resources/images/flagChina.png"
            modeButton.style.backgroundImage = "url('" + url + "')";
            styleChina.disabled = true
            styleNormal.disabled = false
            video.hidden = true
            video.muted = true
            video.currentTime = 0;
            shopGuy.hidden = true
        }
    }


