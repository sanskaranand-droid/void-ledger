
import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import SourceDetail from './components/SourceDetail';
import { Toaster, toast } from 'react-hot-toast';
import useLocalStorage from './hooks/useLocalStorage';

function App() {
  // Data Model
  // sources: { id: string, name: string, balance: number }[]
  // transactions: { id: string, sourceId: string, type: 'Borrow' | 'Lend' | 'Repayment', amount: number, date: string, description: string }[]

  const [sources, setSources] = useLocalStorage('tracker_sources', []);
  const [transactions, setTransactions] = useLocalStorage('tracker_transactions', []);

  // UI State
  const [currentView, setCurrentView] = useState('dashboard'); // 'dashboard' | 'detail'
  const [selectedSourceId, setSelectedSourceId] = useState(null);


  // Actions
  const addSource = (name) => {
    const newSource = {
      id: crypto.randomUUID(),
      name,
      balance: 0,
      createdAt: new Date().toISOString()
    };
    setSources([...sources, newSource]);
    toast.success(`Entity "${name}" Initialized`, {
      icon: '⚡',
      duration: 4000
    });
  };

  const addTransaction = (transactionData) => {
    const newTransaction = {
      id: crypto.randomUUID(),
      ...transactionData
    };
    setTransactions([...transactions, newTransaction]);

    // Update Source Balance
    setSources(sources.map(source => {
      if (source.id === transactionData.sourceId) {
        let balanceChange = 0;
        // Logic:
        // Borrow: Balance decreases (I owe money)
        // Lend: Balance increases (I am owed money)
        // Repayment: Depends on context?
        // Let's refine the model from TransactionItem:
        // Borrow: -Amount
        // Lend: +Amount
        // Repayment: 
        //   If I am repaying a debt (logic: money flows OUT from me to reduce debt): Effect is positive on Net Worth? No.
        //   Let's stick to "Balance with this source".
        //   Positive Balance = They owe me.
        //   Negative Balance = I owe them.

        switch (transactionData.type) {
          case 'Borrow': // I take money. I owe them. Balance goes DOWN.
            balanceChange = -transactionData.amount;
            break;
          case 'Lend': // I give money. They owe me. Balance goes UP.
            balanceChange = transactionData.amount;
            break;
          case 'Repayment':
            // This is tricky. Who is repaying whom?
            // "Part Payment" or "Repayment" usually implies settling the outstanding balance.
            // If Balance is Negative (I owe them), a Repayment means I pay them -> Balance goes UP (towards 0).
            // If Balance is Positive (They owe me), a Repayment means they pay me -> Balance goes DOWN (towards 0).

            // To simplify, let's treat "Repayment" as a specific "Settlement" Type.
            // But we need to know direction.
            // Maybe we should just use "Give" and "Take" as primitives?
            // Or ask user for direction in Repayment?

            // Let's assume standard behavior:
            // If I click "Repayment" in a "Borrowing" context (Negative Balance), I am paying back. (+Balance)
            // If I click "Repayment" in a "Lending" context (Positive Balance), I am getting paid. (-Balance)

            // Heuristic for MVP:
            // If current balance < 0, Repayment = I pay (+Balance)
            // If current balance > 0, Repayment = They pay (-Balance)
            // If 0, ambiguous. Default to +Balance (I pay)?

            if (source.balance < 0) {
              balanceChange = transactionData.amount; // Reducing negative balance
            } else {
              balanceChange = -transactionData.amount; // Reducing positive balance
            }
            break;
          default:
            balanceChange = 0;
        }

        return { ...source, balance: source.balance + balanceChange };
      }
      return source;
    }));

    // Choose icon based on type for extra flavor
    let icon = '✅';
    if (transactionData.type === 'Borrow') icon = '🔴';
    if (transactionData.type === 'Lend') icon = '🟢';
    if (transactionData.type === 'Repayment') icon = '🔄';

    toast.success('Transaction Executed Successfully', {
      icon,
      duration: 3000
    });
  };

  const handleSelectSource = (source) => {
    setSelectedSourceId(source.id);
    setCurrentView('detail');
  };

  const handleBack = () => {
    setSelectedSourceId(null);
    setCurrentView('dashboard');
  };

  const selectedSource = sources.find(s => s.id === selectedSourceId);
  const sourceTransactions = transactions.filter(t => t.sourceId === selectedSourceId);

  return (
    <div className="min-h-screen pb-20 relative">
      <div className="container">
        {currentView === 'dashboard' && (
          <Dashboard
            sources={sources}
            onSelectSource={handleSelectSource}
            onAddSource={addSource}
          />
        )}

        {currentView === 'detail' && selectedSource && (
          <SourceDetail
            source={selectedSource}
            transactions={sourceTransactions}
            onAddTransaction={addTransaction}
            onBack={handleBack}
          />
        )}
      </div>

      {/* React Hot Toast Configured for Void Ledger */}
      <Toaster
        position="top-right"
        toastOptions={{
          className: '',
          style: {
            background: 'rgba(17, 17, 22, 0.95)',
            border: '1px solid var(--border-highlight)',
            padding: '16px',
            color: 'var(--text-primary)',
            borderRadius: '2px',
            fontFamily: 'var(--font-mono)',
            fontSize: '14px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.8)',
            borderLeft: '4px solid var(--neon-lime)',
            backdropFilter: 'blur(10px)',
          },
          success: {
            style: {
              borderLeft: '4px solid var(--neon-lime)',
            },
            iconTheme: {
              primary: 'var(--neon-lime)',
              secondary: 'black',
            },
          },
          error: {
            style: {
              borderLeft: '4px solid var(--neon-rose)',
            },
            iconTheme: {
              primary: 'var(--neon-rose)',
              secondary: 'black',
            },
          },
        }}
      />
    </div>
  );
}

export default App;
