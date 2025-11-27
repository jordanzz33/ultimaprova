const db = require("../data/connection");

const cadastrarReservas = async (req, res) => {
    const { id_sala, id_aluno, hora, data_reserva } = req.body;
    const novaReserva = await db.query("INSERT INTO reserva VALUES (DEFAULT, ?, ?, ?, ?)", [id_sala, id_aluno, hora, data_reserva]);

    const reservaINFO = {
        id: novaReserva[0].insertId,
        id_sala: id_sala,
        id_aluno: id_aluno,
        hora: hora,
        data_reserva: data_reserva
    }
    res.json(reservaINFO).status(201).end();
}


const listarReservas = async (req, res) => {
    const lista = await db.query("SELECT * FROM reserva;")
    res.json(lista[0]).end();
}

const excluirReserva = async (req, res) => {
    const id = req.params.id;

    try {
        const remove = await db.query("DELETE FROM reserva WHERE id= ?", [id]);

        console.log(remove);

        res.status(200).end();

    } catch (error) {
        console.log(error);

        const err = { msg: "reserva não encontrado" };
        if (error.errno === 1451) {
            err.msg = "Não foi Possível excluir Reserva"
        }
        res.status(500).json(err).end();
    }
}

const atualizarReserva = async (req, res) => {
    const { id_sala, id_aluno, hora, data_reserva, id_reserva } = req.body;

    try {
        const update = await db.query("UPDATE reserva SET id_sala = ?, id_aluno = ?, hora = ?, data_reserva = ?  WHERE id_reserva= ?", [id_sala, id_aluno, hora, data_reserva, id_reserva]);

        const info = { msg: "" };

        if (update[0].affectedRows === 1) {
            info.msg = "Atualizado com sucesso";
        } else if (update[0].affectedRows === 0) {
            info.msg = "Reserva não encontrado";
        }

        res.status(200).json(info).end();

    } catch (error) {
        console.log(error);
        res.status(500).end();
    }
}

module.exports = {
    cadastrarReservas,
    listarReservas,
    excluirReserva,
    atualizarReserva,
}
