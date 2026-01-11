import React from 'react';

const TransactionItem = ({ transaction }) => {
    const { id, type, amount, date, description } = transaction;

    const dateObj = new Date(date);
    const formattedDate = dateObj.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit' }).replace('/', '.');
    const time = dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });

    // Tech badge logic
    const getBadgeStyle = (type) => {
        switch (type) {
            case 'Borrow': return { color: 'var(--neon-rose)', border: '1px solid var(--neon-rose)' };
            case 'Lend': return { color: 'var(--neon-lime)', border: '1px solid var(--neon-lime)' };
            case 'Repayment': return { color: 'var(--neon-cyan)', border: '1px solid var(--neon-cyan)' };
            default: return { color: 'var(--text-secondary)', border: '1px solid var(--border-dim)' };
        }
    };

    const badgeStyle = getBadgeStyle(type);

    return (
        <div className="group flex items-center justify-between p-4 border border-[var(--border-dim)] bg-[var(--bg-surface)] hover:border-[var(--text-tertiary)] hover:bg-[var(--bg-surface-elevated)] transition-all duration-200 rounded-sm mb-1">
            <div className="flex items-center gap-6">
                {/* Tech Date Box */}
                <div className="flex flex-col items-start justify-center w-14 font-mono text-xs opacity-70 group-hover:opacity-100 transition-opacity">
                    <span className="text-[var(--text-primary)] font-bold">{formattedDate}</span>
                    <span className="text-[var(--text-tertiary)]">{time}</span>
                </div>

                {/* Content */}
                <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-3">
                        <span style={badgeStyle} className="px-2 py-[2px] text-[10px] font-mono font-bold uppercase tracking-wider rounded-sm">
                            {type}
                        </span>
                        <span className="font-mono text-xs text-[var(--text-tertiary)] uppercase tracking-widest hidden sm:inline">
                            TX::{id.slice(0, 8)}
                        </span>
                    </div>
                    <span className="text-sm font-medium text-[var(--text-primary)] tracking-tight group-hover:text-[var(--neon-cyan)] transition-colors">
                        {description || 'UNLABELED_TRANSACTION'}
                    </span>
                </div>
            </div>

            {/* Amount */}
            <div className="text-right">
                <div className={`text-xl font-mono font-bold tracking-tighter ${type === 'Borrow' ? 'text-[var(--neon-rose)]' : 'text-[var(--neon-lime)]'}`}>
                    {type === 'Borrow' ? '-' : '+'}{Number(amount).toLocaleString()}
                </div>
            </div>
        </div>
    );
};

export default TransactionItem;
