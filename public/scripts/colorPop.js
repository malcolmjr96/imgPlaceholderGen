let fontColor = document.getElementById("font-color");
let wordColorSelect = document.getElementsByClassName("wordColorSelect");
let txtSelect = document.getElementById("colorSelectText");
let bgSelect = document.getElementById("colorSelectBg");
let txtColorPicker = document.getElementById("font-color-picker");
let bgColorPicker = document.getElementById("background-color-picker");
let bgColor = document.getElementById("background-color-hex");
let txtColor = document.getElementById("font-color-hex");

console.log(txtColorPicker);

let colorJSON;
(function () {
    let xhttp = new XMLHttpRequest();

    xhttp.onload = function () {
        if (xhttp.status === 200) {
            colorJSON = this.responseText;
            colorJSON = JSON.parse(colorJSON);
            populateColorSelect(colorJSON);
        } else {
            console.log("Request Failure.");
        }
    };
    xhttp.open("GET", "./assets/json/html_color_names_with_hex.json", true);
    xhttp.send();
})();

function populateColorSelect(colorData) {
    let firstTime = false;
    // console.log(Object.keys(colorData));
    // console.log(colorData);

    for (let i = 0; i < wordColorSelect.length; i++) {
        Object.keys(colorData).forEach((colorTitle) => {
            let createOptionGrp = document.createElement("optgroup");
            createOptionGrp.setAttribute("label", colorTitle);
            wordColorSelect[i].append(createOptionGrp);

            Object.values(colorData[colorTitle]).forEach((color) => {
                if (!firstTime) {
                    txtColor.setAttribute("placeholder", color.hex);
                    bgColor.setAttribute("placeholder", color.hex);
                    txtColorPicker.value = color.hex;
                    bgColorPicker.value = color.hex;
                    firstTime = true;
                }
                let hex = color.hex;

                let colorName = color.name;
                let createOption = document.createElement("option");
                createOption.setAttribute("value", colorName);
                createOption.setAttribute("name", colorName);
                createOption.setAttribute("id", hex);
                createOption.textContent = colorName;
                createOptionGrp.appendChild(createOption);
            });
        });
    }
}

function hexToRGB(color) {
    let red = 0;
    let green = 0;
    let blue = 0;

    if (color.length == 4) {
        red = "0x" + h[1] + h[1];
        green = "0x" + h[2] + h[2];
        blue = "0x" + h[3] + h[3];
    } else if (color.length === 7) {
        red = "0x" + h[1] + h[2];
        green = "0x" + h[3] + h[4];
        blue = "0x" + h[5] + h[6];
    }

    return "rgb(" + +red + "," + +green + "," + +blue + ")";
}
