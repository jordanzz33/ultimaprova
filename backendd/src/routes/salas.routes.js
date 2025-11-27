const express = require("express");
const router = express.Router();

const SalasController = require("../controllers/salas.controller");

router.get("/sala/listar", SalasController.listarSala);
router.post("/sala/cadastrar", SalasController.cadastrarSala);
router.delete("/sala/delete/:id", SalasController.excluirSala);
router.put("/sala/atualizar/:id", SalasController.atualizarSala);
router.get("/totalporsala", SalasController.totalPorSala);

module.exports = router;
