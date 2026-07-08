
const pool = require('./config/conexao');

class Usuario {
    static async listarTodos() {
        const [rows] = await pool.query('SELECT * FROM usuarios ORDER BY created_at DESC');
        return rows;
    }

    static async buscarPorId(id) {
        const [rows] = await pool.query('SELECT * FROM usuarios WHERE id = ?', [id]);
        return rows[0];
    }

    static async criar({ nome, email, senha, tipo = 'funcionario', telefone }) {
        const [result] = await pool.query(
            'INSERT INTO usuarios (nome, email, senha, tipo, telefone) VALUES (?, ?, ?, ?, ?)',
            [nome, email, senha, tipo, telefone]
        );
        return { id: result.insertId, nome, email, tipo, telefone };
    }

    static async atualizar(id, { nome, email, tipo, telefone }) {
        const [result] = await pool.query(
            'UPDATE usuarios SET nome = ?, email = ?, tipo = ?, telefone = ? WHERE id = ?',
            [nome, email, tipo, telefone, id]
        );
        return { id, nome, email, tipo, telefone };
    }

    static async deletar(id) {
        await pool.query('DELETE FROM usuarios WHERE id = ?', [id]);
        return { id };
    }
}


class Quarto {
    static async listarTodos() {
        const [rows] = await pool.query('SELECT * FROM quartos ORDER BY nome');
        return rows;
    }

    static async listarDisponiveis() {
        const [rows] = await pool.query('SELECT * FROM quartos WHERE status = "disponivel" ORDER BY nome');
        return rows;
    }

    static async buscarPorId(id) {
        const [rows] = await pool.query('SELECT * FROM quartos WHERE id = ?', [id]);
        return rows[0];
    }

    static async criar({ nome, descricao, capacidade, preco_diaria, imagem, comodidades, status = 'disponivel' }) {
        const [result] = await pool.query(
            'INSERT INTO quartos (nome, descricao, capacidade, preco_diaria, imagem, comodidades, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [nome, descricao, capacidade, preco_diaria, imagem, comodidades, status]
        );
        return { id: result.insertId, nome, capacidade, preco_diaria, status };
    }

    static async atualizar(id, { nome, descricao, capacidade, preco_diaria, imagem, comodidades, status }) {
        const [result] = await pool.query(
            'UPDATE quartos SET nome = ?, descricao = ?, capacidade = ?, preco_diaria = ?, imagem = ?, comodidades = ?, status = ? WHERE id = ?',
            [nome, descricao, capacidade, preco_diaria, imagem, comodidades, status, id]
        );
        return { id, nome, status };
    }

    static async deletar(id) {
        await pool.query('DELETE FROM quartos WHERE id = ?', [id]);
        return { id };
    }
}


class Reserva {
    static async listarTodas() {
        const [rows] = await pool.query(`
            SELECT r.*, q.nome as quarto_nome 
            FROM reservas r 
            LEFT JOIN quartos q ON r.quarto_id = q.id 
            ORDER BY r.data_checkin DESC
        `);
        return rows;
    }

    static async buscarPorId(id) {
        const [rows] = await pool.query(`
            SELECT r.*, q.nome as quarto_nome 
            FROM reservas r 
            LEFT JOIN quartos q ON r.quarto_id = q.id 
            WHERE r.id = ?
        `, [id]);
        return rows[0];
    }

    static async criar({ quarto_id, nome_cliente, email_cliente, telefone_cliente, data_checkin, data_checkout, numero_hospedes, observacoes }) {
      
        const [quarto] = await pool.query('SELECT preco_diaria FROM quartos WHERE id = ?', [quarto_id]);
        const dias = Math.ceil((new Date(data_checkout) - new Date(data_checkin)) / (1000 * 60 * 60 * 24));
        const valor_total = dias * quarto[0].preco_diaria;

        const [result] = await pool.query(
            'INSERT INTO reservas (quarto_id, nome_cliente, email_cliente, telefone_cliente, data_checkin, data_checkout, numero_hospedes, valor_total, observacoes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [quarto_id, nome_cliente, email_cliente, telefone_cliente, data_checkin, data_checkout, numero_hospedes, valor_total, observacoes]
        );
        return { id: result.insertId, quarto_id, nome_cliente, valor_total };
    }

    static async atualizar(id, { status, observacoes }) {
        const [result] = await pool.query(
            'UPDATE reservas SET status = ?, observacoes = ? WHERE id = ?',
            [status, observacoes, id]
        );
        return { id, status };
    }

    static async deletar(id) {
        await pool.query('DELETE FROM reservas WHERE id = ?', [id]);
        return { id };
    }
}


class Contato {
    static async listarTodos() {
        const [rows] = await pool.query('SELECT * FROM contatos ORDER BY created_at DESC');
        return rows;
    }

    static async criar({ nome, email, telefone, assunto, mensagem }) {
        const [result] = await pool.query(
            'INSERT INTO contatos (nome, email, telefone, assunto, mensagem) VALUES (?, ?, ?, ?, ?)',
            [nome, email, telefone, assunto, mensagem]
        );
        return { id: result.insertId, nome, email, assunto };
    }

    static async marcarComoLido(id) {
        const [result] = await pool.query('UPDATE contatos SET status = "lido" WHERE id = ?', [id]);
        return { id, status: 'lido' };
    }

    static async deletar(id) {
        await pool.query('DELETE FROM contatos WHERE id = ?', [id]);
        return { id };
    }
}


class Animal {
    static async listarTodos() {
        const [rows] = await pool.query('SELECT * FROM animais ORDER BY especie, nome');
        return rows;
    }

    static async buscarPorId(id) {
        const [rows] = await pool.query('SELECT * FROM animais WHERE id = ?', [id]);
        return rows[0];
    }

    static async criar({ nome, especie, raca, idade_aproximada, descricao, imagem, status = 'ativo' }) {
        const [result] = await pool.query(
            'INSERT INTO animais (nome, especie, raca, idade_aproximada, descricao, imagem, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [nome, especie, raca, idade_aproximada, descricao, imagem, status]
        );
        return { id: result.insertId, nome, especie };
    }

    static async atualizar(id, { nome, especie, raca, idade_aproximada, descricao, imagem, status }) {
        const [result] = await pool.query(
            'UPDATE animais SET nome = ?, especie = ?, raca = ?, idade_aproximada = ?, descricao = ?, imagem = ?, status = ? WHERE id = ?',
            [nome, especie, raca, idade_aproximada, descricao, imagem, status, id]
        );
        return { id, nome, especie };
    }

    static async deletar(id) {
        await pool.query('DELETE FROM animais WHERE id = ?', [id]);
        return { id };
    }
}


class Atividade {
    static async listarTodas() {
        const [rows] = await pool.query('SELECT * FROM atividades ORDER BY nome');
        return rows;
    }

    static async listarAtivas() {
        const [rows] = await pool.query('SELECT * FROM atividades WHERE status = "ativa" ORDER BY nome');
        return rows;
    }

    static async buscarPorId(id) {
        const [rows] = await pool.query('SELECT * FROM atividades WHERE id = ?', [id]);
        return rows[0];
    }

    static async criar({ nome, descricao, duracao, preco, imagem, dia_semana, horario, status = 'ativa' }) {
        const [result] = await pool.query(
            'INSERT INTO atividades (nome, descricao, duracao, preco, imagem, dia_semana, horario, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [nome, descricao, duracao, preco, imagem, dia_semana, horario, status]
        );
        return { id: result.insertId, nome, preco };
    }

    static async atualizar(id, { nome, descricao, duracao, preco, imagem, dia_semana, horario, status }) {
        const [result] = await pool.query(
            'UPDATE atividades SET nome = ?, descricao = ?, duracao = ?, preco = ?, imagem = ?, dia_semana = ?, horario = ?, status = ? WHERE id = ?',
            [nome, descricao, duracao, preco, imagem, dia_semana, horario, status, id]
        );
        return { id, nome };
    }

    static async deletar(id) {
        await pool.query('DELETE FROM atividades WHERE id = ?', [id]);
        return { id };
    }
}


module.exports = {
    Usuario,
    Quarto,
    Reserva,
    Contato,
    Animal,
    Atividade
};