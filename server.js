
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const pool = require('./config/conexao');
const { Usuario, Quarto, Reserva, Contato, Animal, Atividade } = require('./classes');

const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get('/', (req, res) => {
    res.json({
        message: 'API Hotel Fazenda Paraíso',
        status: 'online',
        version: '1.0.0'
    });
});


app.get('/api/usuarios', async (req, res) => {
    try {
        const usuarios = await Usuario.listarTodos();
        res.json(usuarios);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.get('/api/usuarios/:id', async (req, res) => {
    try {
        const usuario = await Usuario.buscarPorId(req.params.id);
        if (!usuario) {
            return res.status(404).json({ error: 'Usuário não encontrado' });
        }
        res.json(usuario);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.post('/api/usuarios', async (req, res) => {
    try {
        const { nome, email, senha, tipo, telefone } = req.body;
        const novoUsuario = await Usuario.criar({ nome, email, senha, tipo, telefone });
        res.status(201).json(novoUsuario);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.put('/api/usuarios/:id', async (req, res) => {
    try {
        const { nome, email, tipo, telefone } = req.body;
        const usuarioAtualizado = await Usuario.atualizar(req.params.id, { nome, email, tipo, telefone });
        res.json(usuarioAtualizado);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.delete('/api/usuarios/:id', async (req, res) => {
    try {
        await Usuario.deletar(req.params.id);
        res.json({ message: 'Usuário deletado com sucesso' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.get('/api/quartos', async (req, res) => {
    try {
        const quartos = await Quarto.listarTodos();
        res.json(quartos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.get('/api/quartos/disponiveis', async (req, res) => {
    try {
        const quartos = await Quarto.listarDisponiveis();
        res.json(quartos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.get('/api/quartos/:id', async (req, res) => {
    try {
        const quarto = await Quarto.buscarPorId(req.params.id);
        if (!quarto) {
            return res.status(404).json({ error: 'Quarto não encontrado' });
        }
        res.json(quarto);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.post('/api/quartos', async (req, res) => {
    try {
        const novoQuarto = await Quarto.criar(req.body);
        res.status(201).json(novoQuarto);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.put('/api/quartos/:id', async (req, res) => {
    try {
        const quartoAtualizado = await Quarto.atualizar(req.params.id, req.body);
        res.json(quartoAtualizado);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.delete('/api/quartos/:id', async (req, res) => {
    try {
        await Quarto.deletar(req.params.id);
        res.json({ message: 'Quarto deletado com sucesso' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.get('/api/reservas', async (req, res) => {
    try {
        const reservas = await Reserva.listarTodas();
        res.json(reservas);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.get('/api/reservas/:id', async (req, res) => {
    try {
        const reserva = await Reserva.buscarPorId(req.params.id);
        if (!reserva) {
            return res.status(404).json({ error: 'Reserva não encontrada' });
        }
        res.json(reserva);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.post('/api/reservas', async (req, res) => {
    try {
        const novaReserva = await Reserva.criar(req.body);
        res.status(201).json(novaReserva);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/reservas/:id', async (req, res) => {
    try {
        const reservaAtualizada = await Reserva.atualizar(req.params.id, req.body);
        res.json(reservaAtualizada);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.delete('/api/reservas/:id', async (req, res) => {
    try {
        await Reserva.deletar(req.params.id);
        res.json({ message: 'Reserva cancelada com sucesso' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/contatos', async (req, res) => {
    try {
        const contatos = await Contato.listarTodos();
        res.json(contatos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/contatos', async (req, res) => {
    try {
        const novoContato = await Contato.criar(req.body);
        res.status(201).json(novoContato);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.put('/api/contatos/:id/lido', async (req, res) => {
    try {
        const contatoAtualizado = await Contato.marcarComoLido(req.params.id);
        res.json(contatoAtualizado);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.delete('/api/contatos/:id', async (req, res) => {
    try {
        await Contato.deletar(req.params.id);
        res.json({ message: 'Mensagem deletada com sucesso' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.get('/api/animais', async (req, res) => {
    try {
        const animais = await Animal.listarTodos();
        res.json(animais);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.get('/api/animais/:id', async (req, res) => {
    try {
        const animal = await Animal.buscarPorId(req.params.id);
        if (!animal) {
            return res.status(404).json({ error: 'Animal não encontrado' });
        }
        res.json(animal);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.post('/api/animais', async (req, res) => {
    try {
        const novoAnimal = await Animal.criar(req.body);
        res.status(201).json(novoAnimal);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.put('/api/animais/:id', async (req, res) => {
    try {
        const animalAtualizado = await Animal.atualizar(req.params.id, req.body);
        res.json(animalAtualizado);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.delete('/api/animais/:id', async (req, res) => {
    try {
        await Animal.deletar(req.params.id);
        res.json({ message: 'Animal deletado com sucesso' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.get('/api/atividades', async (req, res) => {
    try {
        const atividades = await Atividade.listarTodas();
        res.json(atividades);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.get('/api/atividades/ativas', async (req, res) => {
    try {
        const atividades = await Atividade.listarAtivas();
        res.json(atividades);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.get('/api/atividades/:id', async (req, res) => {
    try {
        const atividade = await Atividade.buscarPorId(req.params.id);
        if (!atividade) {
            return res.status(404).json({ error: 'Atividade não encontrada' });
        }
        res.json(atividade);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/atividades', async (req, res) => {
    try {
        const novaAtividade = await Atividade.criar(req.body);
        res.status(201).json(novaAtividade);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.put('/api/atividades/:id', async (req, res) => {
    try {
        const atividadeAtualizada = await Atividade.atualizar(req.params.id, req.body);
        res.json(atividadeAtualizada);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.delete('/api/atividades/:id', async (req, res) => {
    try {
        await Atividade.deletar(req.params.id);
        res.json({ message: 'Atividade deletada com sucesso' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});



app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
    console.log(`📍 Acesse: http://localhost:${PORT}`);
    console.log(`🔗 API: http://localhost:${PORT}/api`);
});
