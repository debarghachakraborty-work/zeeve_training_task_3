import {
  createBill,
  getBillsByUser,
  getBillById,
  updateBill,
  deleteBill,
} from '../models/bills.model.js';

export const createBillHandler = async (req, res) => {
  try {
    const user_id = req.user.id;
    const { title, amount, due_date, paid } = req.body;
    if (!title || amount == null) {
      return res.status(400).json({ message: 'Title and amount required' });
    }
    const bill = await createBill({ user_id, title, amount, due_date, paid });
    return res.status(201).json(bill);
  } catch (error) {
    console.log('Error in createBillHandler', error.message);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const listBillsHandler = async (req, res) => {
  try {
    const user_id = req.user.id;
    const bills = await getBillsByUser(user_id);
    return res.status(200).json(bills);
  } catch (error) {
    console.log('Error in listBillsHandler', error.message);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const getBillHandler = async (req, res) => {
  try {
    const user_id = req.user.id;
    const { id } = req.params;
    const bill = await getBillById(id, user_id);
    if (!bill) return res.status(404).json({ message: 'Bill not found' });
    return res.status(200).json(bill);
  } catch (error) {
    console.log('Error in getBillHandler', error.message);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateBillHandler = async (req, res) => {
  try {
    const user_id = req.user.id;
    const { id } = req.params;
    const fields = req.body;
    const updated = await updateBill(id, user_id, fields);
    if (!updated) return res.status(404).json({ message: 'Bill not found' });
    return res.status(200).json(updated);
  } catch (error) {
    console.log('Error in updateBillHandler', error.message);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const deleteBillHandler = async (req, res) => {
  try {
    const user_id = req.user.id;
    const { id } = req.params;
    const deleted = await deleteBill(id, user_id);
    if (!deleted) return res.status(404).json({ message: 'Bill not found' });
    return res.status(200).json({ message: 'Bill deleted' });
  } catch (error) {
    console.log('Error in deleteBillHandler', error.message);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
