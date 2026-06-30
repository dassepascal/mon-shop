export default function StatsCard({ label, value, sub, color = 'brand', icon }) {
    const colors = {
        brand:   'bg-brand-50 text-brand-500',
        success: 'bg-green-50 text-green-600',
        warning: 'bg-yellow-50 text-yellow-600',
        danger:  'bg-red-50 text-red-600',
        ink:     'bg-slate-100 text-slate-600',
    };

    return (
        <div className="bg-white rounded-2xl border border-border p-6">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm text-ink-muted font-medium">{label}</p>
                    <p className="text-3xl font-black text-ink mt-1">{value}</p>
                    {sub && <p className="text-xs text-ink-muted mt-1">{sub}</p>}
                </div>
                {icon && (
                    <div className={`p-3 rounded-xl ${colors[color]}`}>
                        {icon}
                    </div>
                )}
            </div>
        </div>
    );
}
