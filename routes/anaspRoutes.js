import express from 'express';

import { competicaoLista } from '../controller/anaspController';
import { setorLista } from '../controller/anaspController';

const router = express.Router();

router.get('/competicaoLista', competicaoLista);
router.get('/setorLista', setorLista);

export default router;