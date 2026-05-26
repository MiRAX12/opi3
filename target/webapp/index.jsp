<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ page pageEncoding="UTF-8" %>

<!doctype html>
<html lang="en-US">
<head>
    <meta charset="utf-8"/>
    <title>
        1st laba.com
    </title>
    <meta name="author" content="MiRAX">
    <meta name="description"
          content="An easy way to determine if you
can hit in a small blue area">
    <link rel="stylesheet" id="normal" href="styles/styles.css"/>
    <link disabled rel="stylesheet" id="china" href="styles/stylesChina.css"/>
    <link rel="icon" href="images/favicon.ico" type="image/x-icon"/>
</head>

<body>
<div class="main">
    <video src="images/video.mp4" type="video/mp4" id="videoChina" hidden="hidden" muted loop></video>
    <div class="video-bg__content">

    <div class="bg header">Нагорный Николай Викторович Группа:Р3217 Вариант:466823</div>
    <div class="content">
        <div class="bg plot">
            <canvas class="bg0" id="canvas" width="660" height="660"></canvas>
        </div>
        <div class="right">
            <div class="bg formContainer">
                <div class="bg0 form">
                <form  aria-disabled="true" class="plotForm" method="post">
                    <fieldset>
                        <legend>Выберите параметр и координаты</legend>
                        <div>
                            <label for="xVal">Выберите X: </label>
                            <input type="text" id="xVal" name="xVal" placeholder="Значение X" minlength="1" required>
                        </div>
                        <div> Выберите Y:
                            <input type="radio" name="yVal" value="-3" id="y-3" required><label for="y-3">-3</label>
                            <input type="radio" name="yVal" value="-2" id="y-2"><label for="y-2">-2</label>
                            <input type="radio" name="yVal" value="-1" id="y-1"><label for="y-1">-1</label>
                            <input type="radio" name="yVal" value="0" id="y0"><label for="y0">0</label>
                            <input type="radio" name="yVal" value="1" id="y1"><label for="y1">1</label>
                            <input type="radio" name="yVal" value="2" id="y2"><label for="y2">2</label>
                            <input type="radio" name="yVal" value="3" id="y3"><label for="y3">3</label>
                            <input type="radio" name="yVal" value="4" id="y4"><label for="y4">4</label>
                            <input type="radio" name="yVal" value="5" id="y5"><label for="y5">5</label>
                        </div>
                        <div class="checkbox-required">Выберите R:
                            <input type="checkbox" name="rVal" value="1" id="r1"><label for="r1">1</label>
                            <input type="checkbox" name="rVal" value="1.5" id="r1.5"><label for="r1.5">1.5</label>
                            <input type="checkbox" name="rVal" value="2" id="r2"><label for="r2">2</label>
                            <input type="checkbox" name="rVal" value="2.5" id="r2.5"><label for="r2.5">2.5</label>
                            <input type="checkbox" name="rVal" value="3" id="r3"><label for="r3">3</label>
                        </div>
                        <div class="send">
                            <button class="sendButton" id="sendButton" disabled>Подождите...</button>
                        </div>
                    </fieldset>
                </form>
                </div>
            </div>
            <div class="bg log">
                <div class="tableContainer">
                <table class="logTable">
                    <tr>
                        <th>X</th>
                        <th>Y</th>
                        <th>R</th>
                        <th>Result</th>
                        <th>Time</th>
                        <th>Execution time, ns</th>
                    </tr>
                    <tbody id="tbody">
                    <jsp:include page="table.jsp"/>
                    </tbody>
                </table>
                </div>
            </div>
        </div>
    </div>
        <div class="footer">
            <div class="shopDiv">
                <button id="openShop" hidden="hidden"></button>
            </div>
            <div class="changeModeDiv">
                <button id="muteButton"></button>
                <button id="changeModeButton" hidden="hidden"></button>
            </div>
        </div>

        <div id="socialCreditSystem">
            <img id="socialCreditImage" src="images/kind.png"/>
            <label id="socialCreditLabel">Your social credit:</label>
            <label id="creditCounter"> 0000 0000 0000 0000 0000 0000 0000 0000 0000 0000</label>
        </div>
    </div>

</div>
<div class="shop" id="shop" hidden="hidden">
    <div class="shop_container">
        <div class="shop_body">
            <video src="images/ShopGuy.webm" id="ShopGuy" muted></video>

            <div id="greeting"></div>
            <button>

            </button>
            <div class="shop_close" id="shop_close">&#10006</div>
        </div>
    </div>
</div>
<script src="scripts/validation.js" type="module"></script>
<script src="scripts/shop.js"></script>
</body>
</html>