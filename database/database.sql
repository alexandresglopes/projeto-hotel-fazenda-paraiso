
CREATE DATABASE IF NOT EXISTS hotel_fazenda_paraiso
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;


USE hotel_fazenda_paraiso;


CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,
    tipo ENUM('admin', 'funcionario') DEFAULT 'funcionario',
    telefone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE quartos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    descricao TEXT,
    capacidade INT NOT NULL,
    preco_diaria DECIMAL(10, 2) NOT NULL,
    imagem VARCHAR(255),
    comodidades TEXT,
    status ENUM('disponivel', 'ocupado', 'manutencao') DEFAULT 'disponivel',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE reservas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    quarto_id INT NOT NULL,
    nome_cliente VARCHAR(100) NOT NULL,
    email_cliente VARCHAR(100) NOT NULL,
    telefone_cliente VARCHAR(20) NOT NULL,
    data_checkin DATE NOT NULL,
    data_checkout DATE NOT NULL,
    numero_hospedes INT NOT NULL,
    status ENUM('pendente', 'confirmada', 'cancelada', 'concluida') DEFAULT 'pendente',
    observacoes TEXT,
    valor_total DECIMAL(10, 2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (quarto_id) REFERENCES quartos(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE contatos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    telefone VARCHAR(20),
    assunto VARCHAR(150),
    mensagem TEXT NOT NULL,
    status ENUM('novo', 'lido', 'respondido') DEFAULT 'novo',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE animais (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    especie VARCHAR(50) NOT NULL,
    raca VARCHAR(100),
    idade_aproximada VARCHAR(50),
    descricao TEXT,
    imagem VARCHAR(255),
    status ENUM('ativo', 'inativo') DEFAULT 'ativo',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE atividades (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    descricao TEXT,
    duracao VARCHAR(50),
    preco DECIMAL(10, 2) DEFAULT 0.00,
    imagem VARCHAR(255),
    dia_semana VARCHAR(100),
    horario VARCHAR(50),
    status ENUM('ativa', 'inativa') DEFAULT 'ativa',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


INSERT INTO usuarios (nome, email, senha, tipo, telefone) VALUES
('Administrador', 'admin@fazendaparaiso.com.br', 'admin123', 'admin', '(21) 99999-9999');


INSERT INTO quartos (nome, descricao, capacidade, preco_diaria, comodidades, status) VALUES
('Chalé Rústico', 'Chalé aconchegante com vista para o campo', 4, 350.00, 'TV, Ar Condicionado, Frigobar, Varanda', 'disponivel'),
('Suíte Família', 'Suíte espaçosa ideal para famílias', 6, 550.00, 'TV, Ar Condicionado, Frigobar, Cozinha, Varanda', 'disponivel'),
('Quarto Standard', 'Quarto confortável e prático', 2, 250.00, 'TV, Ar Condicionado, Frigobar', 'disponivel');


INSERT INTO animais (nome, especie, raca, idade_aproximada, descricao) VALUES
('Pé de Pano', 'Cavalo', 'Mangalarga', '5 anos', 'Cavalo dócil para passeios'),
('Mimosa', 'Vaca', 'Holandesa', '3 anos', 'Vaca leiteira que produz leite fresco'),
('Galinha Pintadinha', 'Galinha', 'Caipira', '1 ano', 'Galinha que bota ovos frescos todo dia');


INSERT INTO atividades (nome, descricao, duracao, preco, dia_semana, horario) VALUES
('Passeio a Cavalo', 'Passeio guiado pelos trilhos da fazenda', '1 hora', 50.00, 'Todos os dias', '09:00 às 17:00'),
('Ordenha da Vaca', 'Aprenda a ordenhar e tome leite fresco', '30 minutos', 0.00, 'Sábados e Domingos', '07:00 às 08:00'),
('Trilha Ecológica', 'Caminhada pela mata com guia', '2 horas', 30.00, 'Sábados', '08:00 às 10:00');

