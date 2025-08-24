import React, { useState, useEffect, useMemo } from 'react';
import { PlusCircle, Trash2, TrendingUp, TrendingDown, Settings, Edit } from 'lucide-react';

// --- STYLES COMPONENT ---
const GlobalStyles = () => (
  <style>{`
    /* General App Styling */
    @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');

    :root {
      --primary-text: #2c3e50;
      --secondary-text: #7f8c8d;
      --card-bg: rgba(255, 255, 255, 0.75);
      --border-color: rgba(255, 255, 255, 0.5);
      --shadow-color: rgba(0, 0, 0, 0.06);
      --income-color: #20bf55;
      --expense-color: #ff6b6b;
      --accent-start: #6a11cb;
      --accent-end: #2575fc;
    }

    body {
      background: linear-gradient(135deg, #f5f7fa 0%, #e0eafc 100%);
      font-family: 'Poppins', sans-serif;
      color: var(--primary-text);
      margin: 0;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem 1rem;
    }

    /* Header */
    .header {
      text-align: center;
      margin-bottom: 3rem;
    }

    .header h1 {
      font-size: 3rem;
      font-weight: 800;
      color: transparent;
      background: linear-gradient(to right, var(--accent-start), var(--accent-end));
      -webkit-background-clip: text;
      background-clip: text;
      margin-bottom: 0.5rem;
    }
    
    .header p {
        font-size: 1.1rem;
        color: var(--secondary-text);
        margin-top: 0;
    }

    /* Main Layout */
    .app-layout {
      display: grid;
      grid-template-columns: 1fr;
      gap: 2rem;
    }
    @media (min-width: 1024px) {
      .app-layout { grid-template-columns: 1fr 1.5fr; }
    }
    .main-content, .sidebar { display: flex; flex-direction: column; gap: 2rem; }

    /* Shared Card Styles */
    .card {
      background-color: var(--card-bg);
      padding: 1.5rem;
      border-radius: 20px;
      box-shadow: 0 10px 30px var(--shadow-color);
      border: 1px solid var(--border-color);
      backdrop-filter: blur(15px);
      -webkit-backdrop-filter: blur(15px);
    }
    .card-header {
      font-size: 1.25rem;
      font-weight: 600;
      margin-top: 0;
      border-bottom: 1px solid #e0e0e0;
      padding-bottom: 0.75rem;
      margin-bottom: 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    /* Balance & Inc/Exp */
    .balance h1 { font-size: 3rem; margin-top: 0.5rem; font-weight: 700; }
    .balance-positive { color: var(--income-color); }
    .balance-negative { color: var(--expense-color); }
    .inc-exp-container { display: flex; text-align: center; }
    .inc-exp-container > div { flex: 1; }
    .inc-exp-container > div:first-of-type { border-right: 1px solid #e0e0e0; }
    .inc-exp-container h4 { margin: 0; text-transform: uppercase; font-weight: 600; color: var(--secondary-text); font-size: 1rem; display: flex; align-items: center; justify-content: center; gap: 8px; }
    .inc-exp-container p { font-size: 2rem; font-weight: 600; margin: 0.5rem 0 0 0; }
    .money.plus { color: var(--income-color); }
    .money.minus { color: var(--expense-color); }

    /* Transaction List */
    .list { list-style-type: none; padding: 0; margin: 0; max-height: 500px; overflow-y: auto; padding-right: 10px; }
    .list li { background-color: rgba(255,255,255,0.8); display: flex; justify-content: space-between; align-items: center; position: relative; padding: 1rem; margin-bottom: 0.75rem; border-radius: 12px; border-left: 6px solid; transition: transform 0.2s ease, box-shadow 0.2s ease; box-shadow: 0 2px 5px rgba(0,0,0,0.05); }
    .list li:hover { transform: translateX(5px); box-shadow: 0 4px 10px rgba(0,0,0,0.08); }
    .list li.plus { border-color: var(--income-color); }
    .list li.minus { border-color: var(--expense-color); }
    .action-buttons { display: flex; align-items: center; gap: 10px; opacity: 0; transition: opacity 0.3s ease; }
    .list li:hover .action-buttons { opacity: 1; }
    .action-btn { cursor: pointer; background: none; border: 0; padding: 4px; border-radius: 50%; display: flex; transition: background-color 0.2s; }
    .action-btn.edit:hover { background-color: rgba(37, 117, 252, 0.1); }
    .action-btn.delete:hover { background-color: rgba(255, 107, 107, 0.2); }

    /* Form & Buttons */
    .form-control { margin-bottom: 1rem; }
    .form-control label { display: block; margin-bottom: 0.5rem; font-weight: 500; color: var(--secondary-text); }
    .form-control input, .form-control select { color: var(--primary-text); background-color: #fdfdfd; border: 1px solid #e0e0e0; border-radius: 10px; display: block; width: 100%; padding: 0.8rem; font-size: 1rem; box-sizing: border-box; transition: border-color 0.3s ease, box-shadow 0.3s ease; }
    .form-control input:focus, .form-control select:focus { outline: none; border-color: var(--accent-start); box-shadow: 0 0 0 3px rgba(106, 17, 203, 0.15); }
    .btn { cursor: pointer; background: linear-gradient(to right, var(--accent-start), var(--accent-end)); color: #fff; border: 0; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; font-weight: 600; padding: 0.9rem; margin-top: 1rem; width: 100%; border-radius: 12px; transition: all 0.3s ease; box-shadow: 0 4px 15px rgba(0,0,0,0.1); }
    .btn:hover { transform: translateY(-2px); box-shadow: 0 7px 20px rgba(0,0,0,0.15); }
    
    /* Transaction Type Toggle */
    .type-toggle { display: flex; border: 1px solid #e0e0e0; border-radius: 12px; overflow: hidden; margin-bottom: 1.5rem; }
    .type-toggle button { flex: 1; padding: 0.75rem; background-color: transparent; border: none; cursor: pointer; font-size: 1rem; font-weight: 500; color: var(--secondary-text); transition: all 0.3s ease; }
    .type-toggle button.active { background-color: #fff; color: var(--accent-start); box-shadow: 0 2px 10px rgba(0,0,0,0.05); }

    /* Modal */
    .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000; backdrop-filter: blur(5px); }
    .modal-content { background-color: #fff; padding: 2rem; border-radius: 20px; width: 90%; max-width: 400px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
    
    /* Footer */
    .footer { text-align: center; padding: 2rem; margin-top: 2rem; color: var(--secondary-text); font-size: 0.9rem; }
    .footer button { background: none; border: none; color: var(--accent-start); text-decoration: underline; cursor: pointer; }
  `}</style>
);

// --- MODAL COMPONENTS ---
const SetLimitModal = ({ currentLimit, onSetLimit, onClose }) => {
    const [newLimit, setNewLimit] = useState(currentLimit);
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <h3 className="card-header">Set Spending Limit</h3>
                <div className="form-control">
                    <label htmlFor="limit">Monthly Limit</label>
                    <input id="limit" type="number" value={newLimit} onChange={e => setNewLimit(e.target.value)} placeholder="e.g., 1000" />
                </div>
                <button className="btn" onClick={() => onSetLimit(parseFloat(newLimit) || 0)}>Save Limit</button>
            </div>
        </div>
    );
};

const EditTransactionModal = ({ transaction, onEdit, onClose }) => {
    const [text, setText] = useState(transaction.text);
    const [amount, setAmount] = useState(transaction.amount);
    const [category, setCategory] = useState(transaction.category);

    const handleSave = () => {
        onEdit({ ...transaction, text, amount: parseFloat(amount) || 0, category });
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <h3 className="card-header">Edit Transaction</h3>
                <div className="form-control">
                    <label>Description</label>
                    <input type="text" value={text} onChange={e => setText(e.target.value)} />
                </div>
                <div className="form-control">
                    <label>Amount</label>
                    <input type="number" value={amount} onChange={e => setAmount(e.target.value)} />
                </div>
                {amount < 0 && (
                    <div className="form-control">
                        <label>Category</label>
                        <select value={category} onChange={e => setCategory(e.target.value)}>
                            <option value="Food">Food</option>
                            <option value="Transport">Transport</option>
                            <option value="Shopping">Shopping</option>
                            <option value="Bills">Bills</option>
                            <option value="Entertainment">Entertainment</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                )}
                <button className="btn" onClick={handleSave}>Save Changes</button>
            </div>
        </div>
    );
};


// --- UI COMPONENTS ---
const Header = () => ( 
    <header className="header">
        <h1>SpendWise</h1>
        <p>Your Personal Finance Dashboard</p>
    </header> 
);

const Balance = ({ total }) => (
    <div className="card balance" style={{ textAlign: 'center' }}>
        <h4>Your Balance</h4>
        <h1 className={total >= 0 ? 'balance-positive' : 'balance-negative'}>${total}</h1>
    </div>
);

const IncomeExpenses = ({ income, expense }) => (
    <div className="card inc-exp-container">
        <div><h4><TrendingUp size={20} color="var(--income-color)" /> Income</h4><p className="money plus">${income}</p></div>
        <div><h4><TrendingDown size={20} color="var(--expense-color)" /> Expense</h4><p className="money minus">${expense}</p></div>
    </div>
);

const LimitTracker = ({ expense, limit, onSetLimitClick }) => {
    const expensePercentage = limit > 0 ? (expense / limit) * 100 : 0;
    return (
        <div className="card">
            <div className="card-header">
                <h3>Spending Limit</h3>
                <button className="action-btn" onClick={onSetLimitClick}><Settings size={20} color="var(--secondary-text)" /></button>
            </div>
            <div style={{ marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontSize: '1.5rem', fontWeight: '700' }}>${expense}</span>
                <span style={{ color: 'var(--secondary-text)' }}>of ${limit}</span>
            </div>
            <div style={{ width: '100%', backgroundColor: '#e0e0e0', borderRadius: '9999px', height: '1.25rem', overflow: 'hidden' }}>
                <div style={{ width: `${Math.min(expensePercentage, 100)}%`, height: '100%', borderRadius: '9999px', transition: 'width 0.5s ease-in-out', background: expensePercentage > 100 ? 'linear-gradient(to right, var(--expense-color), #c0392b)' : 'linear-gradient(to right, var(--accent-start), var(--accent-end))' }}></div>
            </div>
        </div>
    );
};

const AddTransaction = ({ onAddTransaction }) => {
    const [type, setType] = useState('expense');
    const [text, setText] = useState('');
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('Food');

    const handleSubmit = (e) => {
        e.preventDefault();
        const finalAmount = type === 'expense' ? -Math.abs(amount) : Math.abs(amount);
        onAddTransaction({ text, amount: finalAmount, category: type === 'income' ? 'Income' : category });
        setText('');
        setAmount('');
        setCategory('Food');
    };

    return (
        <div className="card">
            <h3 className="card-header">Add New Transaction</h3>
            <div className="type-toggle">
                <button onClick={() => setType('expense')} className={type === 'expense' ? 'active' : ''}>Expense</button>
                <button onClick={() => setType('income')} className={type === 'income' ? 'active' : ''}>Income</button>
            </div>
            <form onSubmit={handleSubmit}>
                <div className="form-control">
                    <label htmlFor="text">Description</label>
                    <input id="text" type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder={type === 'expense' ? 'e.g., Coffee' : 'e.g., Salary'} />
                </div>
                <div className="form-control">
                    <label htmlFor="amount">Amount</label>
                    <input id="amount" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="e.g., 4.50" />
                </div>
                {type === 'expense' && (
                    <div className="form-control">
                        <label htmlFor="category">Category</label>
                        <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
                            <option value="Food">Food</option>
                            <option value="Transport">Transport</option>
                            <option value="Shopping">Shopping</option>
                            <option value="Bills">Bills</option>
                            <option value="Entertainment">Entertainment</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                )}
                <button className="btn"><PlusCircle size={20} style={{ marginRight: '8px' }} /> Add Transaction</button>
            </form>
        </div>
    );
};

const TransactionList = ({ transactions, onEditClick, onDeleteTransaction }) => (
    <div className="card">
        <h3 className="card-header">History</h3>
        <ul className="list">
            {transactions.length === 0 ? (
                 <p style={{ textAlign: 'center', color: 'var(--secondary-text)', padding: '2rem 0' }}>No transactions yet.</p>
            ) : (
                transactions.map(t => (
                    <li key={t.id} className={t.amount < 0 ? 'minus' : 'plus'}>
                        <span>{t.text}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <span>{t.amount < 0 ? '-' : '+'}${Math.abs(t.amount)}</span>
                            <div className="action-buttons">
                                <button className="action-btn edit" onClick={() => onEditClick(t)}><Edit size={16} color="#2575fc" /></button>
                                <button className="action-btn delete" onClick={() => onDeleteTransaction(t.id)}><Trash2 size={16} color="#ff6b6b" /></button>
                            </div>
                        </div>
                    </li>
                ))
            )}
        </ul>
    </div>
);

const Footer = ({ onClearData }) => ( <footer className="footer"><p>&copy; {new Date().getFullYear()} SpendWise | <button onClick={onClearData}>Clear All Data</button></p></footer> );

// --- MAIN APP COMPONENT ---
const App = () => {
    const [transactions, setTransactions] = useState([]);
    const [limit, setLimit] = useState(1000);
    const [isLimitModalOpen, setLimitModalOpen] = useState(false);
    const [editingTransaction, setEditingTransaction] = useState(null);

    // --- BROWSER TAB TITLE ---
    useEffect(() => { document.title = 'SpendWise'; }, []);
    
    // --- LOCAL STORAGE PERSISTENCE ---
    useEffect(() => { 
        const storedTransactions = JSON.parse(localStorage.getItem('transactions_final')); 
        if (storedTransactions) setTransactions(storedTransactions);
        
        const storedLimit = JSON.parse(localStorage.getItem('limit_final')); 
        if (storedLimit) setLimit(storedLimit);
    }, []);

    useEffect(() => { localStorage.setItem('transactions_final', JSON.stringify(transactions)); }, [transactions]);
    useEffect(() => { localStorage.setItem('limit_final', JSON.stringify(limit)); }, [limit]);

    // --- CALCULATIONS ---
    const { income, expense, total } = useMemo(() => {
        const amounts = transactions.map(t => t.amount);
        const total = amounts.reduce((a, i) => a + i, 0).toFixed(2);
        const income = amounts.filter(i => i > 0).reduce((a, i) => a + i, 0).toFixed(2);
        const expense = (amounts.filter(i => i < 0).reduce((a, i) => a + i, 0) * -1).toFixed(2);
        return { income, expense, total };
    }, [transactions]);

    // --- EVENT HANDLERS ---
    const handleAddTransaction = ({ text, amount, category }) => {
        if (!text.trim() || !amount) { alert('Please add a description and amount.'); return; }
        const newTransaction = { id: Date.now(), text, amount: +amount, category };
        setTransactions(prev => [newTransaction, ...prev]);
    };

    const handleDeleteTransaction = (id) => { setTransactions(prev => prev.filter(t => t.id !== id)); };
    const handleEditTransaction = (updated) => { setTransactions(prev => prev.map(t => t.id === updated.id ? updated : t)); setEditingTransaction(null); };
    const handleSetLimit = (newLimit) => { setLimit(newLimit); setLimitModalOpen(false); };
    const handleClearData = () => { if (window.confirm('Are you sure you want to delete all data? This cannot be undone.')) { setTransactions([]); setLimit(1000); } };

    return (
        <>
            <GlobalStyles />
            <div className="container">
                <Header />
                <div className="app-layout">
                    <div className="sidebar">
                        <Balance total={total} />
                        <IncomeExpenses income={income} expense={expense} />
                        <LimitTracker expense={expense} limit={limit} onSetLimitClick={() => setLimitModalOpen(true)} />
                    </div>
                    <div className="main-content">
                        <AddTransaction onAddTransaction={handleAddTransaction} />
                        <TransactionList transactions={transactions} onEditClick={setEditingTransaction} onDeleteTransaction={handleDeleteTransaction} />
                    </div>
                </div>
            </div>
            <Footer onClearData={handleClearData} />

            {isLimitModalOpen && <SetLimitModal currentLimit={limit} onSetLimit={handleSetLimit} onClose={() => setLimitModalOpen(false)} />}
            {editingTransaction && <EditTransactionModal transaction={editingTransaction} onEdit={handleEditTransaction} onClose={() => setEditingTransaction(null)} />}
        </>
    );
};

export default App;
