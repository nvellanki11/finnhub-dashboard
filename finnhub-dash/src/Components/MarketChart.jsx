import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './MarketChart.css';

function PriceTooltip({ active, payload, label }) {
    if (!active || !payload?.length || payload[0].value == null) return null;
    return (
        <div className='chart-tooltip'>
            <div className='chart-tooltip-value'>${payload[0].value.toFixed(2)}</div>
            <div className='chart-tooltip-label'>{payload[0].payload.name} ({label})</div>
        </div>
    );
}

export default function MarketChart({ quotes }) {
    const data = quotes.map(item => ({
        symbol: item.symbol,
        name: item.name,
        price: typeof item.quote?.c === 'number' ? item.quote.c : null,
    }));
    const hasData = data.some(item => item.price != null);

    return (
        <div className='market-chart'>
            <div className='market-chart-card'>
                <h3>Price by stock</h3>
                {data.length === 0 ? (
                    <p className='empty-state'>No stocks match your search.</p>
                ) : hasData ? (
                    <ResponsiveContainer width='100%' height={280}>
                        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                            <CartesianGrid vertical={false} stroke='var(--border)' />
                            <XAxis
                                dataKey='symbol'
                                tickLine={false}
                                axisLine={{ stroke: 'var(--border)' }}
                                tick={{ fill: 'var(--text)', fontSize: 13 }}
                            />
                            <YAxis
                                tickLine={false}
                                axisLine={false}
                                tick={{ fill: 'var(--text)', fontSize: 13 }}
                                tickFormatter={(value) => `$${value}`}
                                width={60}
                            />
                            <Tooltip content={<PriceTooltip />} cursor={{ fill: 'var(--accent-bg)' }} />
                            <Bar dataKey='price' fill='var(--accent)' radius={[4, 4, 0, 0]} maxBarSize={32} />
                        </BarChart>
                    </ResponsiveContainer>
                ) : (
                    <p className='empty-state'>Loading price data…</p>
                )}
            </div>
        </div>
    );
}
