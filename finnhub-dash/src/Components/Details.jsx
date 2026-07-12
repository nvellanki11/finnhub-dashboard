import { Link } from 'react-router';
import './Details.css';

export default function Details({ stock }) {
    if (!stock) {
        return (
            <div className='details'>
                <p className='empty-state'>No stock selected.</p>
                <Link to='/'>Back to dashboard</Link>
            </div>
        );
    }

    const { name, symbol, quote } = stock;

    return (
        <div className='details'>
            <Link to='/'>Back to dashboard</Link>
            <h2>{name} ({symbol})</h2>
            {quote ? (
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
            ) : (
                <p className='empty-state'>No quote data available.</p>
            )}
        </div>
    );
}
