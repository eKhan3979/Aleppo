import express from 'express';

import {
    categoriaLista,
    categoriaValueLabel,
    competicaoLista,
    competicaoProgramacao,
    competicaoValueLabel,
    competicaoSetorAtletas,
    modalidadeLista,
    setorCompeticaoLista,
    setorInscricoes,
    setorLista } 
from '../controller/anaspController.js';

const router = express.Router();

router.get('/categoriaLista', categoriaLista);
router.get('/categoriaValueLabel', categoriaValueLabel);
router.get('/competicaoLista', competicaoLista);
router.get('/competicaoProgramacao/:idCompeticao', competicaoProgramacao);
router.get('/competicaoValueLabel', competicaoValueLabel);
router.get('/competicaoSetorAtletas/:idCompeticao/:idSetor', competicaoSetorAtletas);
router.get('/modalidadeLista', modalidadeLista);
router.get('/setorCompeticaoLista/:idCompeticao', setorCompeticaoLista);
router.get('/setorInscricoes/:idCompeticao/:idSetor/:idCategoria', setorInscricoes);
router.get('/setorLista', setorLista);

export default router;