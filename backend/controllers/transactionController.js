import Transaction from '../models/Transaction.js';

// @desc    Get all transactions for the logged-in user
// @route   GET /api/transactions
// @access  Private
export const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user._id }).sort({ date: -1 });
    return res.json(transactions);
  } catch (error) {
    console.error('Fetch Transactions Error:', error.message);
    return res.status(500).json({ message: 'Server error fetching transactions' });
  }
};

// @desc    Create a new transaction
// @route   POST /api/transactions
// @access  Private
export const createTransaction = async (req, res) => {
  const { title, amount, type, category, date } = req.body;

  try {
    // Basic validation
    if (!title || !amount || !type || !category) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Double check type value
    if (type !== 'income' && type !== 'expense') {
      return res.status(400).json({ message: "Type must be either 'income' or 'expense'" });
    }

    const transaction = await Transaction.create({
      user: req.user._id,
      title,
      amount: Number(amount),
      type,
      category,
      date: date || new Date(),
    });

    return res.status(201).json(transaction);
  } catch (error) {
    console.error('Create Transaction Error:', error.message);
    return res.status(500).json({ message: 'Server error creating transaction' });
  }
};

// @desc    Delete a transaction
// @route   DELETE /api/transactions/:id
// @access  Private
export const deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    // Verify ownership: Ensure the logged-in user owns the transaction
    if (transaction.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to delete this transaction' });
    }

    await transaction.deleteOne();

    return res.json({ message: 'Transaction successfully removed', id: req.params.id });
  } catch (error) {
    console.error('Delete Transaction Error:', error.message);
    return res.status(500).json({ message: 'Server error deleting transaction' });
  }
};
