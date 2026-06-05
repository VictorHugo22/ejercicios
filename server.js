const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.static("public"));

app.post("/login", (req, res) => {
    console.log("Llegó una petición a /login");

    res.json({
        mensaje: "Sí se conectó con server.js"
    });
});

app.listen(PORT, () => {
    console.log(`Servidor activo en http://localhost:${PORT}`);
});