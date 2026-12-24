import categoriaDados from '../dados/anasp/categoriaDados.js';
import competicaoDados from '../dados/anasp/competicaoDados.js';
import modalidadeDados from '../dados/anasp/modalidadeDados.js';
import setorDados from "../dados/anasp/setorDados.js";

export const categoriaLista = (req, res) => {
    (async() => {
        try {
            const dados = new categoriaDados();

            const rows = await dados.categoriaLista();

            res.status(200).json(rows);
        } catch (erro) {
            res.status(500).json({
                erro: erro.message
            });
        }
    })
};

export const competicaoLista = (req, res) => {
    (async() => {
        try {
            const dados = new competicaoDados();

            const rows = await dados.competicaoLista();

            res.status(200).json(rows);
        } catch (erro) {
            res.status(500).json({
                erro: erro.message
            });
        }
    })();
};

export const modalidadeLista = (req, res) => {
    (async() => {
        try {
            const dados = new modalidadeDados();

            const rows = await dados.modalidadeDados();

            res.status(200).json(rows);
        } catch (erro) {
            res.status(500).json({
                erro: erro.message
            });
        }
    });
}

export const setorLista = (req, res) => {
    (async() => {
        try {
            const dados = new setorDados();

            const rows = await dados.setorLista();

            res.status(200).json(rows);
        } catch (erro) {
            res.status(500).json({
                erro: erro.message
            });
        }
    })();
};