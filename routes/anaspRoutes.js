import express from 'express';

import {
    categoriaLista,
    competicaoLista,
    modalidadeLista,
    setorLista } 
from '../controller/anaspController.js';

const router = express.Router();

router.get('/categoriaLista', categoriaLista);
router.get('/competicaoLista', competicaoLista);
router.get('/modalidadeLista', modalidadeLista);
router.get('/setorLista', setorLista);

export default router;