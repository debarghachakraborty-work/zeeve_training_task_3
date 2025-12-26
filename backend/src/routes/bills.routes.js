import express from 'express';
import {
  createBillHandler,
  listBillsHandler,
  getBillHandler,
  updateBillHandler,
  deleteBillHandler,
} from '../controllers/bills.controller.js';

const router = express.Router();

router.post('/', createBillHandler);
router.get('/', listBillsHandler);
router.get('/:id', getBillHandler);
router.put('/:id', updateBillHandler);
router.delete('/:id', deleteBillHandler);

export default router;
