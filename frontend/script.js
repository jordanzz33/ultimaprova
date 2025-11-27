let salas = [...salasIniciais];
let alunos = [...alunosIniciais];
let reservas = [...reservasIniciais];

function renderSalas() {
    const div = document.getElementById("lista-salas");
    div.innerHTML = "";

    salas.forEach(s => {
        div.innerHTML += `
            <div class="card">
                <h3>${s.nome}</h3>
                <p>ID: ${s.id}</p>
                <p>Capacidade: ${s.capacidade}</p>
            </div>
        `;
    });
}

function renderAlunos() {
    const div = document.getElementById("lista-alunos");
    div.innerHTML = "";

    alunos.forEach(a => {
        div.innerHTML += `
            <div class="card">
                <h3>${a.nome}</h3>
                <p>ID: ${a.id}</p>
                <p>Turma: ${a.turma}</p>
            </div>
        `;
    });
}

function renderReservas() {
    const div = document.getElementById("lista-reservas");
    div.innerHTML = "";

    reservas.forEach(r => {
        const aluno = alunos.find(a => a.id == r.id_aluno);
        const sala = salas.find(s => s.id == r.id_sala);

        div.innerHTML += `
            <div class="card">
                <h3>Reserva ${r.id}</h3>
                <p>${r.data} - ${r.hora}</p>
                <p>Aluno: ${aluno ? aluno.nome : "?"}</p>
                <p>Sala: ${sala ? sala.nome : "?"}</p>
            </div>
        `;
    });
}

document.getElementById("form-sala").onsubmit = (e) => {
    e.preventDefault();

    const sala = {
        id: salas.length + 1,
        nome: document.getElementById("sala_nome").value,
        capacidade: parseInt(document.getElementById("sala_cap").value)
    };

    salas.push(sala);
    renderSalas();
    e.target.reset();
};

document.getElementById("form-aluno").onsubmit = (e) => {
    e.preventDefault();

    const aluno = {
        id: alunos.length + 1,
        nome: document.getElementById("aluno_nome").value,
        turma: document.getElementById("aluno_turma").value
    };

    alunos.push(aluno);
    renderAlunos();
    e.target.reset();
};

document.getElementById("form-reserva").onsubmit = (e) => {
    e.preventDefault();

    const reserva = {
        id: reservas.length + 1,
        id_aluno: parseInt(document.getElementById("res_id_aluno").value),
        id_sala: parseInt(document.getElementById("res_id_sala").value),
        data: document.getElementById("res_data").value,
        hora: document.getElementById("res_hora").value
    };

    reservas.push(reserva);
    renderReservas();
    e.target.reset();
};

renderSalas();
renderAlunos();
renderReservas();
