import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router';
import { DefaultApi } from 'finnhub';
import MarketChart from './MarketChart';
import './DataRows.css';

export default function DataRows({ quotes: visibleQuotes, onQuotesLoaded }) {
    const [micronQuote, setMicronQuote] = useState(null);
    const [sandiskQuote, setSandiskQuote] = useState(null);
    const [teslaQuote, setTeslaQuote] = useState(null);
    const [nvidiaQuote, setNvidiaQuote] = useState(null);
    const [appleQuote, setAppleQuote] = useState(null);
    const [microsoftQuote, setMicrosoftQuote] = useState(null);
    const [intelQuote, setIntelQuote] = useState(null);
    const [amdQuote, setAmdQuote] = useState(null);
    const [metaQuote, setMetaQuote] = useState(null);
    const [amazonQuote, setAmazonQuote] = useState(null);

    useEffect(() => {
        const finnhubClient = new DefaultApi('d94hrhpr01qib64at0igd94hrhpr01qib64at0j0');

        finnhubClient.quote('MU', (error, data, response) => {
            setMicronQuote(data);
        });
        finnhubClient.quote('SNDK', (error, data, response) => {
            setSandiskQuote(data);
        });
        finnhubClient.quote('TSLA', (error, data, response) => {
            setTeslaQuote(data);
        });
        finnhubClient.quote('NVDA', (error, data, response) => {
            setNvidiaQuote(data);
        });
        finnhubClient.quote('AAPL', (error, data, response) => {
            setAppleQuote(data);
        });
        finnhubClient.quote('MSFT', (error, data, response) => {
            setMicrosoftQuote(data);
        });
        finnhubClient.quote('INTC', (error, data, response) => {
            setIntelQuote(data);
        });
        finnhubClient.quote('AMD', (error, data, response) => {
            setAmdQuote(data);
        });
        finnhubClient.quote('META', (error, data, response) => {
            setMetaQuote(data);
        });
        finnhubClient.quote('AMZN', (error, data, response) => {
            setAmazonQuote(data);
        });
    }, []);

    const quotes = useMemo(() => [
        { name: 'Micron', symbol: 'MU', quote: micronQuote },
        { name: 'Sandisk', symbol: 'SNDK', quote: sandiskQuote },
        { name: 'Tesla', symbol: 'TSLA', quote: teslaQuote },
        { name: 'Nvidia', symbol: 'NVDA', quote: nvidiaQuote },
        { name: 'Apple', symbol: 'AAPL', quote: appleQuote },
        { name: 'Microsoft', symbol: 'MSFT', quote: microsoftQuote },
        { name: 'Intel', symbol: 'INTC', quote: intelQuote },
        { name: 'AMD', symbol: 'AMD', quote: amdQuote },
        { name: 'Meta', symbol: 'META', quote: metaQuote },
        { name: 'Amazon', symbol: 'AMZN', quote: amazonQuote },
    ], [micronQuote, sandiskQuote, teslaQuote, nvidiaQuote, appleQuote, microsoftQuote, intelQuote, amdQuote, metaQuote, amazonQuote]);

    useEffect(() => {
        onQuotesLoaded(quotes);
    }, [quotes, onQuotesLoaded]);

  return (
    <>
    <div className='data-rows'>
        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Symbol</th>
                    <th>Price</th>
                    <th>More</th>
                </tr>
            </thead>
            <tbody>
                {visibleQuotes.map(item => (
                    <tr key={item.symbol}>
                        <td>{item.name}</td>
                        <td className='symbol'>{item.symbol}</td>
                        <td className='price'>{item.quote ? '$' + item.quote.c.toFixed(2) : 'N/a'}</td>
                        <td className='details-link'>
                            <Link to={`/details/${item.symbol}`}>See More</Link>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
        {visibleQuotes.length === 0 && (
            <p className='empty-state'>No stocks match your search.</p>
        )}
    </div>
    <MarketChart quotes={visibleQuotes} />
    </>
  );
}