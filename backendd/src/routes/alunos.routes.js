const express = require("express");
const router = express.Router();

const AlunoController = require("../controllers/alunos.controller");

router.post("/aluno/cadastrar", AlunoController.cadastrarAluno);
router.get("/aluno/listar", AlunoController.listarAluno);
router.delete("/aluno/delete/:id_aluno", AlunoController.excluirAluno);
router.put("/aluno/atualizar/:id", AlunoController.atualizarAluno);
router.get("/totalporaluno", AlunoController.totalPorAluno);

module.exports = router;
