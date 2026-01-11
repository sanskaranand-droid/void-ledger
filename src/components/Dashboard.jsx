import React, { useState } from 'react';

const Dashboard = ({ sources, onSelectSource, onAddSource }) => {
    const [isAdding, setIsAdding] = useState(false);
    const [newSourceName, setNewSourceName] = useState('');

    const handleAddSubmit = (e) => {
        e.preventDefault();
        if (!newSourceName.trim()) return;
        onAddSource(newSourceName);
        setNewSourceName('');
        setIsAdding(false);
    };

    const totalBalance = sources.reduce((acc, source) => acc + source.balance, 0);

    return (
        <div className="flex flex-col animate-fade-in relative z-10">

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-[var(--border-dim)] pb-6">
                <div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-2 tracking-tighter uppercase">Void Ledger</h1>
                    <p className="text-lg text-[var(--text-secondary)] font-mono tracking-tight">System Status: <span className="text-[var(--neon-green)]">Online</span> // Tracking {sources.length} Sources</p>
                </div>

                {/* Net Position Card */}
                <div className="flex flex-col items-end">
                    <span className="text-xs font-mono text-[var(--text-tertiary)] uppercase tracking-widest mb-1">Net Liquid Position</span>
                    <span className={`text-4xl md:text-5xl font-bold font-mono tracking-tighter ${totalBalance >= 0 ? 'text-[var(--neon-lime)]' : 'text-[var(--neon-rose)]'}`} style={{ textShadow: totalBalance >= 0 ? '0 0 20px rgba(204,255,0,0.2)' : '0 0 20px rgba(255,0,85,0.2)' }}>
                        {totalBalance >= 0 ? '+' : ''}{Math.abs(totalBalance).toLocaleString()}
                        <span className="text-lg opacity-50 ml-1">USD</span>
                    </span>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {/* Add New Source Card - Brutalist/Technical */}
                <div
                    className="group relative flex flex-col items-center justify-center min-h-[220px] border border-dashed border-[var(--border-dim)] rounded-md cursor-pointer hover:border-[var(--neon-lime)] hover:bg-[var(--bg-card)] transition-all duration-300"
                    onClick={() => !isAdding && setIsAdding(true)}
                >
                    {isAdding ? (
                        <form onSubmit={handleAddSubmit} className="w-full px-8" onClick={e => e.stopPropagation()}>
                            <h3 className="text-center mb-6 text-sm font-mono uppercase text-[var(--neon-lime)]">Initialize New Source</h3>
                            <input
                                autoFocus
                                type="text"
                                placeholder="ENTITY_NAME"
                                className="w-full mb-6 text-center bg-transparent border-b border-[var(--border-dim)] focus:border-[var(--neon-lime)] text-xl font-mono rounded-none px-0 py-2"
                                value={newSourceName}
                                onChange={e => setNewSourceName(e.target.value)}
                            />
                            <div className="flex gap-4 justify-center">
                                <button type="button" onClick={() => setIsAdding(false)} className="btn-ghost text-xs hover:text-[var(--neon-rose)]">ABORT</button>
                                <button type="submit" className="btn-ghost text-xs text-[var(--neon-lime)] border border-[var(--neon-lime)] hover:bg-[var(--neon-lime)] hover:text-black px-4 py-1">CONFIRM</button>
                            </div>
                        </form>
                    ) : (
                        <div className="flex flex-col items-center gap-4 group-hover:transform group-hover:scale-105 transition-transform duration-300">
                            <div className="w-16 h-16 border border-[var(--border-dim)] flex items-center justify-center group-hover:border-[var(--neon-lime)] transition-colors rounded-full">
                                <span className="text-3xl text-[var(--text-tertiary)] group-hover:text-[var(--neon-lime)] transition-colors">+</span>
                            </div>
                            <span className="font-mono text-xs text-[var(--text-tertiary)] uppercase tracking-widest group-hover:text-[var(--text-primary)] transition-colors">Add Entity</span>
                        </div>
                    )}
                </div>

                {/* Source Cards */}
                {sources.map((source, index) => (
                    <div
                        key={source.id}
                        onClick={() => onSelectSource(source)}
                        className="card group cursor-pointer relative overflow-hidden flex flex-col justify-between min-h-[220px]"
                        style={{ animationDelay: `${index * 50}ms` }}
                    >
                        {/* Header */}
                        <div className="flex justify-between items-start z-10">
                            <div className="font-mono text-xs text-[var(--text-tertiary)]">ID: {source.id.slice(0, 8)}</div>
                            <div className={`px-2 py-1 text-[10px] font-mono tracking-widest uppercase border ${source.balance >= 0 ? 'border-[var(--neon-lime)] text-[var(--neon-lime)]' : 'border-[var(--neon-rose)] text-[var(--neon-rose)]'}`}>
                                {source.balance >= 0 ? 'CREDIT' : 'DEBT'}
                            </div>
                        </div>

                        {/* Main Content */}
                        <div className="z-10 mt-auto">
                            <h3 className="text-2xl font-bold truncate mb-2 group-hover:text-[var(--neon-cyan)] transition-colors">{source.name}</h3>
                            <div className="text-3xl font-mono font-bold tracking-tighter">
                                <span className={source.balance < 0 ? 'text-[var(--neon-rose)]' : 'text-[var(--neon-lime)]'}>
                                    {source.balance < 0 ? '-' : '+'}{Math.abs(source.balance).toLocaleString()}
                                </span>
                            </div>
                        </div>

                        {/* Hover Glitch Effect Element */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-surface-elevated)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;
