import express from 'express';

import {createOption} from '../controllers/options.controller.js';

const router = express.Router();

router.post('/',createOption);

export default router;