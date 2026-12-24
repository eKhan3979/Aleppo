import express from 'express';

import { setorLista } from '../controller/anaspController';

const router = express.Router();

router.get('/setorLista', setorLista);

export default router;