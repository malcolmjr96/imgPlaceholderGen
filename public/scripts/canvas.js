export function canvasFunction(imageParams) {
    const canvas = document.getElementById("canvas");
    const ctx = canvas.getContext("2d");
    if (imageParams.type === "prefab") {
        console.log(imageParams);

        canvas.width = imageParams.width;
        canvas.height = imageParams.height;
        const imgData = ctx.createImageData(imageParams.width, imageParams.height);

        // create function that will pass colours through HEX to rgb later

        // for (let i = 0; i < imgData.data.length; i += 4) {
        //     imgData.data[i + 0] = redBG;
        //     imgData.data[i + 1] = greenBG;
        //     imgData.data[i + 2] = blueBG;
        //     imgData.data[i + 3] = 255;
        // }

        // ctx.putImageData(imgData, imageParams.width, imageParams.height);
        ctx.fillStyle = `lightgrey`;
        // ctx.fillStyle = "red";
        // ctx.fillRect(0, imageParams.width, imageParams.height);

        ctx.fillRect(0, 0, imgData.width, imgData.height);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `bold 16px Verdana`;
        console.log(ctx);
        ctx.fillStyle = `grey`;
        ctx.fillText(imageParams.userText, imgData.width / 2, imgData.height / 2);
        return 0;
    }
    console.log(imageParams);

    canvas.width = imageParams.width;
    canvas.height = imageParams.height;
    const imgData = ctx.createImageData(canvas.width, canvas.height);

    console.log(imgData);
    console.log(imageParams);
    let hexNoPoundBG = imageParams.backgroundColorPicker.replace("#", "");
    let hexNoPoundText = imageParams.textColorPicker.replace("#", "");
    console.log(hexNoPoundText);
    console.log(hexNoPoundBG);

    // create function that will pass colours through HEX to rgb later
    let redBG = parseInt(hexNoPoundBG.slice(0, 2), 16);
    let greenBG = parseInt(hexNoPoundBG.slice(2, 4), 16);
    let blueBG = parseInt(hexNoPoundBG.slice(4, 6), 16);
    console.log(redBG + "-" + greenBG + "-" + blueBG);

    let redText = parseInt(hexNoPoundText.slice(0, 2), 16);
    let greenText = parseInt(hexNoPoundText.slice(2, 4), 16);
    let blueText = parseInt(hexNoPoundText.slice(4, 6), 16);
    console.log(redText + "-" + greenText + "-" + blueText);

    for (let i = 0; i < imgData.data.length; i += 4) {
        imgData.data[i + 0] = redBG;
        imgData.data[i + 1] = greenBG;
        imgData.data[i + 2] = blueBG;
        imgData.data[i + 3] = 255;
    }

    // ctx.putImageData(imgData, imageParams.width, imageParams.height);
    ctx.fillStyle = `rgb(${redBG}, ${greenBG}, ${blueBG})`;
    // ctx.fillStyle = "red";
    // ctx.fillRect(0, imageParams.width, imageParams.height);

    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.textAlign = "center";
    ctx.font = `30px Verdana`;
    ctx.fillStyle = `rgb(${redText}, ${greenText}, ${blueText})`;

    if (imageParams.userText === "") {
        ctx.fillText(`${canvas.width} x ${canvas.height}`, canvas.width / 2, canvas.height / 2);
    } else {
        ctx.fillText(imageParams.userText, canvas.width / 2, canvas.height / 2);
    }

    // ctx.fillStyle = "rgb(255 221 0)";
    // ctx.fillRect(0, 0, 150, 37.5);
}

// to rga
function hextToRGBA(hexColor) {
    const rgbaValues = {};
}
