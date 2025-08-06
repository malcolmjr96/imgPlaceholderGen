const express = require("express");
const port = 3434;

const app = express();

app.use(express.static("public"));

app.get("/", (req, res) => {
    res.send("Hello, World!");
});

app.listen(port, () => {
    console.log(`App is running on port ${port}, http://localhost:${port}`);
});
