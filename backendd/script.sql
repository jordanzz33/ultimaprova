CREATE DATABASE reserva_salas;
USE reserva_salas;

CREATE TABLE aluno (
    id_aluno INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    turma VARCHAR(50) NOT NULL
);

CREATE TABLE sala (
    id_sala INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    capacidade INT NOT NULL CHECK (capacidade >= 1)
);

CREATE TABLE reserva (
    id_reserva INT AUTO_INCREMENT PRIMARY KEY,
    id_aluno INT NOT NULL,
    id_sala INT NOT NULL,
    data_reserva DATE NOT NULL,
    hora TIME NOT NULL,
    FOREIGN KEY (id_aluno) REFERENCES aluno(id_aluno),
    FOREIGN KEY (id_sala)  REFERENCES sala(id_sala)
);

INSERT INTO aluno (nome, turma) VALUES
('Murilo Jordan', '2A'),
('Gabrielly Souza', '2B'),
('Enzo Matanovic', '1A');

INSERT INTO sala (nome, capacidade) VALUES
('Sala 1 - Estudos', 4),
('Sala 2 - Leitura', 6),
('Sala 3 - Projetos', 8);

INSERT INTO reserva (id_aluno, id_sala, data_reserva, hora) VALUES
(1, 1, '2025-01-10', '09:00'),
(2, 1, '2025-01-11', '10:00'),
(1, 3, '2025-01-12', '14:00'),
(3, 2, '2025-01-15', '08:00'),
(2, 3, '2025-01-16', '16:00');

SELECT 
    s.id_sala,
    s.nome AS sala,
    COUNT(r.id_reserva) AS total_reservas
FROM sala s
LEFT JOIN reserva r ON s.id_sala = r.id_sala
GROUP BY s.id_sala, s.nome;

SELECT 
    a.id_aluno,
    a.nome AS aluno,
    COUNT(r.id_reserva) AS total_reservas
FROM aluno a
LEFT JOIN reserva r ON a.id_aluno = r.id_aluno
GROUP BY a.id_aluno, a.nome;

SELECT
    r.id_reserva,
    r.data_reserva,
    r.hora,
    a.nome AS aluno,
    s.nome AS sala
FROM reserva r
JOIN aluno a ON r.id_aluno = a.id_aluno
JOIN sala s ON r.id_sala = s.id_sala
ORDER BY r.data_reserva, r.hora;
