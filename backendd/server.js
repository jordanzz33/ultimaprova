require("dotenv").config();
const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

const AlunoRoutes = require('./src/routes/alunos.routes');
const SalaRoutes = require('./src/routes/salas.routes');
const ReservaRoutes = require('./src/routes/reservas.routes');

app.use(express.json());
app.use(cors());

app.use(AlunoRoutes);
app.use(SalaRoutes);
app.use(ReservaRoutes);

app.listen(port, () => {
    console.log('Servidor online na ' + port);
});