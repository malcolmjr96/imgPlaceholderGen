import { canvasFunction } from "./canvas.js";

let genBtn = document.getElementById("genBtn");
let downloadBtn = document.getElementById("downloadBtn");

document.getElementById("downloadBtn").disabled = true;

// let fontColor = document.getElementById("font-color");
// let wordColorSelect = document.getElementsByClassName("wordColorSelect");

// let bgSelect = document.getElementById("colorSelectBg");
// let txtColorPicker = document.getElementById("font-color-picker");
// let bgColorPicker = document.getElementById("background-color-picker");
// let bgColor = document.getElementById("background-color-hex");

txtColorPicker.addEventListener("input", function () {
    let txtColor = document.getElementById("font-color-hex");
    let txtSelect = document.getElementById("colorSelectText");
    let txtColorPicker = document.getElementById("font-color-picker");

    txtColor.value = txtColorPicker.value.toUpperCase();

    // console.log("txtSelect: " + txtSelect[txtSelect.selectedIndex].id + "\n" + "txtColor: " + txtColor.value);
    console.log(txtSelect.value);

    // if (txtColor.value === txtSelect[txtSelect.txtColor].id) {
    //     console.log("bo " + txtColor);
    //     txtSelect[txtSelect.selectedIndex].selectedIndex = 2;
    // }
    generateImage();
});

bgColorPicker.addEventListener("input", function () {
    generateImage();
});

genBtn.addEventListener("click", function () {
    let width = document.getElementById("width").value;
    let height = document.getElementById("height").value;

    console.log(width + "x" + height);
    // height should be optional in the future
    if (width.length < 1 && height.length < 1) {
        alert(`100: Width: ${width} and Height: ${height}`);
    } else if (width.length < 1 && height.length > 0) {
        alert("Width not entered.");
    } else if (width.length > 0 && height.length < 1) {
        alert("Height not entered.");
    } else {
        generateImage();
    }
});

txtSelect.addEventListener("input", function () {
    let selectedColor = document.getElementsByName(this.value);
    txtColorPicker.value = selectedColor[0].id;
    txtColor.value = selectedColor[0].id;
    generateImage();
});
bgSelect.addEventListener("input", function () {
    let selectedColor = document.getElementsByName(this.value);
    bgColorPicker.value = selectedColor[0].id;
    bgColor.value = selectedColor[0].id;
    generateImage();
});

downloadBtn.addEventListener("click", downloadImage);

function generateImage(isPrefab) {
    if (isPrefab) {
        let imageParams = {
            type: "prefab",
            name: isPrefab.name,
            width: isPrefab.width,
            height: isPrefab.height,
            userText: isPrefab.userText,
            fontSize: isPrefab.fontSize,
        };
        canvasFunction(imageParams);
        downloadImage(imageParams);
    }

    document.getElementById("downloadBtn").disabled = false;
    let imageParams = {
        width: document.getElementById("width").value,
        height: document.getElementById("height").value,
        userText: document.getElementById("userText").value,
        textFont: document.getElementById("textFont").value,
        textColorPicker: document.getElementById("font-color-picker").value,
        textColorHex: document.getElementById("font-color-hex").value,
        textColorSelect: document.getElementById("colorSelectText").value,
        backgroundColorPicker: document.getElementById("background-color-picker").value,
        backgroundColorHex: document.getElementById("background-color-hex").value,
        backgroundColorSelect: document.getElementById("colorSelectBg").value,
        imageFormat: document.getElementById("imgFormat").value,
        retinaYes: document.getElementById("retinaYes").value,
        retinaNo: document.getElementById("retinaNo").value,
    };
    canvasFunction(imageParams);
    downloadImage(imageParams);
}

// need to work on
function downloadImage(imageParams) {
    let downloadBtn = document.getElementById("downloadBtn");

    const imageDownload = browser.downloads.download({
        url: canvasUrl,
        filename: `placeholder-${imageParams.width}x${imageParams.height}.png`,
    });

    console.log("True");
    let canvasUrl = canvas.toDataURL("image/jpeg", 0.5);
    let testy = `document.location='${canvasUrl}'`;

    downloadBtn.setAttribute("onlick", testy);

    console.log(canvasUrl);
    imageDownload.then();
}

// prefab buttons
let prefab = document.getElementById("prefab");

prefab.addEventListener("click", function (event) {
    console.log(event.target.id);
    prefabSelection(event.target.id);
});

// need to fix
function prefabSelection(prefabID) {
    if (prefabID === "icon16x16") {
        const prefabData = {
            name: "icon16x16",
            width: 16,
            height: 16,
            userText: "m",
            fontSize: "54",
        };
        console.log("icon16x16");
        console.log(prefabData);
        generateImage(prefabData);
    } else if (prefabID === "square500x500") {
        const prefabData = {
            name: "square500x500",
            width: 500,
            height: 500,
            userText: "500x500",
            fontSize: "",
        };
        console.log("square500x500");
        console.log(prefabData);
        generateImage(prefabData);
    } else if (prefabID === "rect200x100") {
        const prefabData = {
            name: "rect200x100",
            width: 200,
            height: 100,
            userText: "200x100",
            fontSize: "",
        };
        console.log("rect200x100");
        console.log(prefabData);
        generateImage(prefabData);
    }
}
