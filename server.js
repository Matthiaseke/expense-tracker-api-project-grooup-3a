
const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware to parse JSON request bodies
app.use(express.json());

// In-memory data store for expenses
let expenses = [
    { id: 1, amount: 12.50, category: 'Food', date: '2026-05-25' },
    { id: 2, amount: 45.00, category: 'Transport', date: '2026-05-27' }
];
// Landing Page for the base URL
app.get('/', (req, res) => {
    res.status(200).send(`
        <div style="font-family: Arial, sans-serif; text-align: center; margin-top: 100px;">
            <h1 style="color: #10b981;">🚀 Group 3 Expense Tracker API is Live!</h1>
            <p style="color: #334155; font-size: 18px;">To view the data endpoints, navigate to: 
                <a href="/api/expenses" style="color: #0f172a; font-weight: bold;">/api/expenses</a>
            </p>
        </div>
    `);
});
// 1. READ ALL (GET)
app.get('/api/expenses', (req, res) => {
    res.status(200).json(expenses);
});

// 2. READ ONE (GET)
app.get('/api/expenses/:id', (req, res) => {
    const expense = expenses.find(e => e.id === parseInt(req.params.id));
    if (!expense) return res.status(404).json({ message: "Expense not found" });
    res.status(200).json(expense);
});

// 3. CREATE (POST)
app.post('/api/expenses', (req, res) => {
    const { amount, category, date } = req.body;
    
    // Simple validation
    if (!amount || !category || !date) {
        return res.status(400).json({ message: "Please provide amount, category, and date" });
    }

    const newExpense = {
        id: expenses.length + 1, // Simple ID generation
        amount: parseFloat(amount),
        category,
        date
    };

    expenses.push(newExpense);
    res.status(201).json(newExpense);
});

// 4. UPDATE (PUT)
app.put('/api/expenses/:id', (req, res) => {
    const expense = expenses.find(e => e.id === parseInt(req.params.id));
    if (!expense) return res.status(404).json({ message: "Expense not found" });

    const { amount, category, date } = req.body;

    // Update fields if they are provided in the request body
    if (amount) expense.amount = parseFloat(amount);
    if (category) expense.category = category;
    if (date) expense.date = date;

    res.status(200).json({ message: "Expense updated successfully", expense });
});

// 5. DELETE (DELETE)
app.delete('/api/expenses/:id', (req, res) => {
    const expenseIndex = expenses.findIndex(e => e.id === parseInt(req.params.id));
    if (expenseIndex === -1) return res.status(404).json({ message: "Expense not found" });

    // Remove from array
    expenses.splice(expenseIndex, 1);
    res.status(200).json({ message: "Expense deleted successfully" });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Expense Tracker API is running on http://localhost:${PORT}`);
});