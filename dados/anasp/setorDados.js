import conexao from '../conexao.js';

class setorDados {
    constructor() { };

    async setorLista() {
        let conn;

        try {
            let sql = "Call u258112148_1.SpASetorLista();";

            conn = await conexao.getConnection();

            const rows = await conn.query(sql);
console.log(rows);
            return rows;
        } catch (e) {
            throw e;
        } finally {
            if (conn) await conn.release();
        }
    }

}

export default setorDados;