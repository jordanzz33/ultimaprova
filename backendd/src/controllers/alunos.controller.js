const db = require("../data/connection");

const cadastrarAluno = async (req, res) => {
           const {nome, turma} = req.body;
           const novoAluno = await db.query("INSERT INTO Aluno VALUES (DEFAULT, ?, ?)", [ nome, turma]);
           const alunoINFO = {
                id: novoAluno[0].insertId,
                nome: nome,
                turma: turma
           }
           res.json(alunoINFO).status(201).end();
}

const listarAluno = async (req, res) => {
          const lista = await db.query("SELECT * FROM Aluno;")            
          res.json(lista[0]).end();
}

const excluirAluno = async(req, res) => {
    const id = req.params.id_aluno;

    try{
         const remove = await db.query("DELETE FROM Aluno WHERE id_aluno = ?", [id]);
         console.log(remove);
            res.status(200).end();

    } catch(error){
            console.log(error);

            const err = { msg : "" };
            if(error.erro === 1451){
                err.msg = "Não foi possível excluir aluno"
            }
                res.status(500).json(err).end();
    }
}

const atualizarAluno =  async (req, res) => {
    const {nome, turma, id_aluno} = req.body;

    try {
        const update = await db.query("UPDATE Aluno SET nome = ?, turma = ? WHERE id_aluno = ?", [nome, turma, id_aluno]);
        const info = {msg : "" };

        if(update[0].affectedRows === 1 ) {
            info.msg = "Atualizado com sucesso";
        }else if(update[0].affectedRows === 0){
            info.msg = "Aluno não encontrado!";
        }
            res.status(200).json(info).end();

    }catch(error) {
        console.log(error);
            res.status(500).end();
    }
}

const totalPorAluno = async (req, res) => {
    try {
    const resultado = await db.query("SELECT COUNT(reserva.id) AS Total_Reservas_Aluno FROM aluno INNER JOIN reserva ON aluno.id = reserva.id_aluno");

    res.status(200).json(resultado[0]);
    }catch(error) {
        console.log(error);
            res.status(500).end();
    }
}

module.exports = {
    cadastrarAluno,
    listarAluno,
    excluirAluno,
    atualizarAluno, 
    totalPorAluno
}
