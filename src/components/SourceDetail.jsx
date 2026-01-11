import React, { useState } from 'react';
import TransactionItem from './TransactionItem';

const SourceDetail = ({ source, transactions, onAddTransaction, onBack }) => {
    const [amount, setAmount] = useState('');
    const [type, setType] = useState('Borrow');
    const [description, setDescription] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!amount) return;

        onAddTransaction({
            sourceId: source.id,
            amount: parseFloat(amount),
            type,
            description,
            date: new Date().toISOString()
        });

        setAmount('');
        setDescription('');
    };

    const sortedTransactions = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date));

    return (
        <div className="flex flex-col gap-10 animate-fade-in pb-20">
            {/* Header */}
            <div className="border-b border-[var(--border-dim)] pb-6">
                <button onClick={onBack} className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[var(--text-secondary)] hover:text-[var(--neon-cyan)] mb-6 transition-colors group">
                    <span className="group-hover:-translate-x-1 transition-transform">←</span>
                    Return to Dashboard
                </button>

                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <div className="font-mono text-xs text-[var(--text-tertiary)] mb-2">ENTITY TARGET</div>
                        <h1 className="text-5xl font-bold uppercase tracking-tight mb-2">{source.name}</h1>
                        <div className="flex items-center gap-4">
                            <span className="font-mono text-xs text-[var(--text-secondary)]">ID: {source.id}</span>
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="font-mono text-xs text-[var(--text-tertiary)] mb-1 uppercase">Net Exposure</div>
                        <span className={`text-4xl font-mono font-bold tracking-tighter ${source.balance < 0 ? 'text-[var(--neon-rose)]' : 'text-[var(--neon-lime)]'}`}>
                            {source.balance < 0 ? '-' : ''}{Math.abs(source.balance).toLocaleString()}
                        </span>
                    </div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

                {/* Left Column: Input Form (4 cols) */}
                <div className="lg:col-span-4">
                    <div className="card sticky top-6 border-[var(--border-highlight)] shadow-[0_0_30px_-10px_rgba(0,0,0,0.5)]">
                        <h3 className="font-mono text-sm uppercase text-[var(--neon-cyan)] mb-6 tracking-widest">Execute Transaction</h3>

                        <form onSubmit={handleSubmit} className="flex flex-col gap-6">

                            {/* Type Selector */}
                            <div className="flex flex-col gap-3">
                                <label className="text-xs font-mono text-[var(--text-secondary)] uppercase">Operation Type</label>
                                <div className="flex gap-2">
                                    {[
                                        { value: 'Borrow', label: 'BORROW', color: 'var(--neon-rose)', bg: 'rgba(255, 0, 85, 0.1)' },
                                        { value: 'Lend', label: 'LEND', color: 'var(--neon-lime)', bg: 'rgba(204, 255, 0, 0.1)' },
                                        { value: 'Repayment', label: 'SETTLE', color: 'var(--neon-cyan)', bg: 'rgba(0, 255, 255, 0.1)' }
                                    ].map((option) => (
                                        <button
                                            key={option.value}
                                            type="button"
                                            onClick={() => setType(option.value)}
                                            style={{
                                                borderColor: type === option.value ? option.color : 'var(--border-dim)',
                                                backgroundColor: type === option.value ? option.bg : 'transparent',
                                                color: type === option.value ? option.color : 'var(--text-secondary)',
                                                boxShadow: type === option.value ? `0 0 10px ${option.bg}` : 'none'
                                            }}
                                            className="flex-1 py-3 text-xs border rounded transition-all duration-200 hover:border-[var(--text-tertiary)]"
                                        >
                                            {option.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Amount Input */}
                            <div className="flex flex-col gap-3">
                                <label className="text-xs font-mono text-[var(--text-secondary)] uppercase">Value (USD)</label>
                                <div className="relative group">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] font-mono">$</span>
                                    <input
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        placeholder="0.00"
                                        className="w-full pl-8 text-xl font-mono bg-[var(--bg-void)] border-[var(--border-dim)] focus:border-[var(--neon-lime)]"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Description Input */}
                            <div className="flex flex-col gap-3">
                                <label className="text-xs font-mono text-[var(--text-secondary)] uppercase">Reference / Note</label>
                                <input
                                    type="text"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    className="bg-[var(--bg-void)] font-mono text-sm"
                                    placeholder="OPTIONAL_REF_ID"
                                />
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="mt-4 w-full py-4 bg-[var(--text-primary)] text-[var(--bg-void)] hover:bg-[var(--neon-lime)] font-bold text-sm uppercase tracking-widest transition-all hover:scale-[1.02]"
                            >
                                Confirm Execution
                            </button>
                        </form>
                    </div>
                </div>

                {/* Right Column: History (8 cols) */}
                <div className="lg:col-span-8">
                    <div className="card h-full min-h-[500px] border-none bg-transparent backdrop-blur-none p-0">
                        <div className="flex items-center justify-between mb-6 border-b border-[var(--border-dim)] pb-2">
                            <h3 className="font-mono text-sm uppercase text-[var(--text-secondary)] tracking-widest">Ledger History</h3>
                            <span className="font-mono text-xs text-[var(--text-tertiary)]">{transactions.length} RECORDS FOUND</span>
                        </div>

                        {sortedTransactions.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-20 border border-dashed border-[var(--border-dim)] rounded-md">
                                <div className="text-[var(--text-tertiary)] text-4xl mb-4 font-mono">00</div>
                                <p className="font-mono text-sm text-[var(--text-secondary)] uppercase tracking-wider">No Data Available</p>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-2">
                                {sortedTransactions.map((t, i) => (
                                    <div key={t.id} style={{ animationDelay: `${i * 30}ms` }} className="animate-fade-in">
                                        <TransactionItem transaction={t} />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SourceDetail;
