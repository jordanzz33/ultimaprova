const db = require("../data/connection");

    const cadastrarSala = async (req, res) => {
        const {nome, capacidade} = req.body;
           const novaSala = await db.query("INSERT INTO Sala VALUES (DEFAULT, ?, ?)", [ nome, capacidade]);
            const SalaINFO = {
                     id: novaSala[0].insertId,
                     nome: nome,
                     capacidade: capacidade
            }
           res.json(SalaINFO).status(201).end();
}

    const listarSala = async (req, res) => {
          const lista = await db.query("SELECT * FROM Sala;")            
          res.json(lista[0]).end();
}

    const excluirSala = async(req, res) => {
        const id = req.params.id_sala;

    try{
         const remove = await db.query("DELETE FROM Sala WHERE id_sala = ?", [id]);
         console.log(remove);

         res.status(200).end();
    } catch(error){
            console.log(error);
                const err = { msg : "" };
                
                if(error.errno === 1451){
                    err.msg = "Não foi Possível excluir Sala"
                }

        res.status(500).json(err).end();
    }
}

    const atualizarSala =  async (req, res) => {
        const {nome, capacidade, id_sala} = req.body;

    try {
        const update = await db.query("UPDATE Sala SET nome = ?, capacidade = ? WHERE id_sala = ?", [nome, capacidade, id_sala]);
        const info = {msg : "" };

            if(update[0].affectedRows === 1 ) {
                info.msg = "Atualizado com sucesso";
            }else if(update[0].affectedRows === 0){
                info.msg = "Sala não encontrado";
            }
        res.status(200).json(info).end();

    }catch(error) {
        console.log(error);
        res.status(500).end();
    }
}

    const totalPorSala = async (req, res) => {
        try {
        const TotalSala = await db.query("SELECT COUNT(reserva.id) AS Total_Reservas_Sala FROM sala INNER JOIN reserva ON sala.id = reserva.id_sala");

    res.status(200).json(TotalSala[0]);
    } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
}

module.exports = {
    cadastrarSala,
    listarSala,
    excluirSala,
    atualizarSala, 
    totalPorSala
}
