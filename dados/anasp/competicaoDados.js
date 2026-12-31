import conexao from '../conexao.js';

class competicaoDados {
    constructor() { }

    async competicaoLista() {
        let conn;

        try {
            let sql = "Call u258112148_1.SpACompeticaoLista();";

            conn = await conexao.getConnection();

            const rows = await conn.query(sql);

            return rows[0];
        } catch (e) {
            throw e;
        } finally {
            if (conn) await conn.release();
        }
    }

    async competicaoValueLabel() {
        let conn;

        try {
            let sql = "Call u258112148_1.SpACompeticaoValueLabel();";

            conn = await conexao.getConnection();

            const rows = await conn.query(sql);

            return rows[0];
        } catch (e) {
            throw e;
        } finally {
            if (conn) await conn.release();
        }
    }

    async competicaoSetorAtletas(idCompeticao, idSetor) {
        let conn;

        try {
            let sql = "Call u258112148_1.SpACompeticaoSetorAtletas(" + idCompeticao + ", " + idSetor + ");";

            conn = await conexao.getConnection();

            const rows = await conn.query(sql);

            return rows[0];
        } catch (e) {
            throw e;
        } finally {
            if (conn) await conn.release();
        }
    }

    async competicaoProgramacao(idCompeticao) {
        let conn;

        try {
            let sql = "Call u258112148_1.SpAProgramacaoProvas(" + idCompeticao + ");";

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

export default competicaoDados;