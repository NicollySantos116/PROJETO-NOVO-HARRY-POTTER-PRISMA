// Lógica (FILTROS), tratativa de erros e regras de negócio
import * as BruxoModel from './../models/bruxoModel.js'

// LISTAR TODOS
export const listarTodos = async (req, res) => {
    try {
        const bruxos = await BruxoModel.encontreTodos();

        if (!bruxos || bruxos.length === 0) {
            return res.status(404).json({
                total: 0,
                mensagem: 'Não há bruxos na lista',
                bruxos: []
            });
        }

        res.status(200).json({
            total: bruxos.length,
            mensagem: 'Lista de bruxos',
            bruxos
        });

    } catch (error) {
        res.status(500).json({
            erro: 'Erro interno de servidor',
            detalhes: error.message,
            status: 500
        });
    }
};

// LISTAR UM
export const listarUm = async (req, res) => {
    try {
        const id = req.params.id;
        const bruxo = await BruxoModel.encontreUm(id);

        if (!bruxo) {
            return res.status(404).json({
                erro: 'Bruxo não encontrado!',
                mensagem: 'Verifique se o id do bruxo existe',
                id: id
            });
        }

        res.status(200).json({
            mensagem: 'Bruxo encontrado',
            bruxo
        });

    } catch (error) {
        res.status(500).json({
            erro: 'Erro ao buscar bruxo por id',
            detalhes: error.message
        });
    }
};

// CRIAR UM NOVO
export const criar = async (req, res) => {
    try {
        const { nome, casa, patronomo, varinha, anoMatricula } = req.body;
        const dado = { nome, casa, patronomo, varinha, anoMatricula };
        const camposObrigatorios = ['nome', 'casa', 'varinha', 'anoMatricula'];

        const faltando = camposObrigatorios.filter(campo => !dado[campo]);

        if (faltando.length > 0) {
            return res.status(400).json({
                erro: `Os seguintes campos são obrigatórios: ${faltando.join(', ')}.`
            });
        }

        const casasValidas = ['Grifinória', 'Sonserina', 'Corvinal', 'Lufa-Lufa'];
        if (!casasValidas.includes(casa)) {
            return res.status(400).json({
                erro: 'Casa inválida! O Chapéu Seletor só reconhece as 4 casas',
                casasValidas
            });
        }

        const novoBruxo = await BruxoModel.criar(req.body);

        res.status(201).json({
            mensagem: 'Bruxo criado com sucesso!',
            bruxo: novoBruxo
        });

    } catch (error) {
        res.status(500).json({
            erro: 'Erro ao criar bruxo',
            detalhes: error.message
        });
    }
};

// DELETAR
export const deletar = async (req, res) => {
    try {
        const id = parseInt(req.params.id);

        const bruxoExiste = await BruxoModel.encontreUm(id);

        if (!bruxoExiste) {
            return res.status(404).json({
                erro: 'Bruxo não encontrado com esse id',
                id: id
            });
        }

        await BruxoModel.deletar(id);

        res.status(200).json({
            mensagem: 'Bruxo apagado com sucesso!',
            bruxoRemovido: bruxoExiste
        });

    } catch (error) {
        res.status(500).json({
            erro: 'Erro ao apagar bruxo!',
            detalhes: error.message
        });
    }
};
