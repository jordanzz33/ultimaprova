const express = require("express");
const router = express.Router();

const ReservaController = require("../controllers/reservas.controller");

router.get("/reserva/listar", ReservaController.listarReservas);
router.post("/reserva/cadastrar", ReservaController.cadastrarReservas);
router.delete("/reserva/delete/:id", ReservaController.excluirReserva);
router.put("/reserva/atualizar/:id", ReservaController.atualizarReserva);

module.exports = router;
