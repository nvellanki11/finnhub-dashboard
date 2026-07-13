import { Link, useParams } from 'react-router';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './Details.css';

function MetricTooltip({ active, payload, label }) {
    if (!active || !payload?.length) return null;
    return (
        <div className='chart-tooltip'>
            <div className='chart-tooltip-value'>${payload[0].value.toFixed(2)}</div>
            <div className='chart-tooltip-label'>{label}</div>
        </div>
    );
}

export default function Details({ quotes }) {
    const { stockSymbol } = useParams();
    const stock = quotes.find(item => item.symbol === stockSymbol);

    if (!stock) {
        return (
            <div className='details'>
                <p className='empty-state'>No stock selected.</p>
                <Link to='/'>Back to dashboard</Link>
            </div>
        );
    }

    const { name, symbol, quote } = stock;

    const chartData = quote ? [
        { metric: 'Open', value: quote.o },
        { metric: 'High', value: quote.h },
        { metric: 'Low', value: quote.l },
        { metric: 'Prev Close', value: quote.pc },
        { metric: 'Current', value: quote.c },
    ] : [];

    return (
        <div className='details'>
            <Link to='/'>Back to dashboard</Link>
            <h2>{name} ({symbol})</h2>
            {quote ? (
                <div className='details-content'>
                    <table>
                        <tbody>
                            <tr>
                                <td>Current Price</td>
                                <td>${quote.c.toFixed(2)}</td>
                            </tr>
                            <tr>
                                <td>Open</td>
                                <td>${quote.o.toFixed(2)}</td>
                            </tr>
                            <tr>
                                <td>High</td>
                                <td>${quote.h.toFixed(2)}</td>
                            </tr>
                            <tr>
                                <td>Low</td>
                                <td>${quote.l.toFixed(2)}</td>
                            </tr>
                            <tr>
                                <td>Previous Close</td>
                                <td>${quote.pc.toFixed(2)}</td>
                            </tr>
                            <tr>
                                <td>Change</td>
                                <td>${(quote.c - quote.pc).toFixed(2)} ({(((quote.c - quote.pc) / quote.pc) * 100).toFixed(2)}%)</td>
                            </tr>
                        </tbody>
                    </table>
                    <div className='details-chart-card'>
                        <h3>Price metrics</h3>
                        <ResponsiveContainer width='100%' height={280}>
                            <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                                <CartesianGrid vertical={false} stroke='var(--border)' />
                                <XAxis
                                    dataKey='metric'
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
                                    domain={['dataMin - 5', 'dataMax + 5']}
                                />
                                <Tooltip content={<MetricTooltip />} cursor={{ fill: 'var(--accent-bg)' }} />
                                <Bar dataKey='value' fill='var(--accent)' radius={[4, 4, 0, 0]} maxBarSize={48} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            ) : (
                <p className='empty-state'>No quote data available.</p>
            )}
        </div>
    );
}
