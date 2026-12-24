import setorDados from "../dados/anasp/setorDados";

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