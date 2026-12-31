import conexao from '../conexao.js';

class setorDados {
    constructor() { };

    async setorCompeticaoLista(idCompeticao) {
        let conn;

        try {
            let sql = "Call u258112148_1.SpACompeticaoSetorLista(" + idCompeticao + ")";

            conn = await conexao.getConnection();

            const rows = await conn.query(sql);

            return rows[0];
        } catch (e) {
            throw e;
        } finally {
            if (conn) await conn.release();
        }
    }

    async setorLista() {
        let conn;

        try {
            let sql = "Call u258112148_1.SpASetorLista();";

            conn = await conexao.getConnection();

            const rows = await conn.query(sql);

            return rows[0];
        } catch (e) {
            throw e;
        } finally {
            if (conn) await conn.release();
        }
    }

    async setorInscricoes(idCompeticao, idSetor, idCategoria) {
        let conn;

        try {
            let sql = "Call u258112148_1.SpASetorInscricoes(" + idCompeticao + ", " + idSetor + ", " + idCategoria + ");"

            conn = await conexao.getConnection();

            const rows = await conn.query(sql);

            return rows[0];
        } catch (e) {
            throw e;
        } finally {
            if (conn) await conn.release();
        }
    }

}

export default setorDados;