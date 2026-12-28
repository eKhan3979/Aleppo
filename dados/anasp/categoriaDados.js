import conexao from '../conexao.js';

class categoriaDados {
    constructor() { }

    async categoriaLista() {
        let conn;

        try {
            let sql = "Call u258112148_1.SpACategoriaLista();";

            conn = await conexao.getConnection();

            const rows = await conn.query(sql);

            return rows[0];
        } catch (e) {
            throw e;
        } finally {
            if (conn) await conn.release();
        }
    }

    async categoriaValueLabel() {
        let conn;

        try {
            let sql = "Call u258112148_1.SpACategoriaValueLabel();";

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

export default categoriaDados;