const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000; // Puerto interno del contenedor

// Servir archivos estáticos de la carpeta "public"
app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
    console.log(`[FRONTEND] Web disponible en puerto ${PORT}`);
});