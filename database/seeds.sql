-- Inserindo alunos
INSERT INTO students (name, age, parent_name, phone)
VALUES 
('Lucas Silva', 8, 'Maria Silva', '11999999999'),
('Ana Souza', 10, 'João Souza', '11988888888'),
('Pedro Santos', 7, 'Carla Santos', '11977777777');

-- Inserindo motoristas
INSERT INTO drivers (name, license_number, phone)
VALUES 
('Carlos Oliveira', 'ABC12345', '11966666666'),
('Roberto Lima', 'XYZ98765', '11955555555');

-- Inserindo rotas
INSERT INTO routes (name, origin, destination, driver_id)
VALUES 
('Rota 1 - Manhã', 'Bairro A', 'Escola Central', 1),
('Rota 2 - Tarde', 'Bairro B', 'Escola Central', 2);

-- Inserindo check-ins simulados
INSERT INTO checkins (student_id, route_id, status)
VALUES 
(1, 1, 'ENTRADA'),
(2, 1, 'ENTRADA'),
(3, 2, 'SAÍDA');