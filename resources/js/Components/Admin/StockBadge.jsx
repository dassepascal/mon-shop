export default function StockBadge({ status, quantity }) {
    const config = {
        ok:      { bg: 'bg-green-100 text-green-700',   label: 'OK' },
        alerte:  { bg: 'bg-yellow-100 text-yellow-700', label: 'Alerte' },
        rupture: { bg: 'bg-red-100 text-red-700',       label: 'Rupture' },
    };

    const { bg, label } = config[status] ?? config.ok;

    return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${bg}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${
                status === 'ok' ? 'bg-green-500' : status === 'alerte' ? 'bg-yellow-500' : 'bg-red-500'
            }`} />
            {label} {quantity !== undefined && `(${quantity})`}
        </span>
    );
}
