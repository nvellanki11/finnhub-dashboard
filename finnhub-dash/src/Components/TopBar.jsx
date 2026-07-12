import { useState, useEffect, useMemo } from 'react';
import './TopBar.css';

export default function TopBar({ quotes, onFilter }) {
    const [searchTerm, setSearchTerm] = useState('');

    const priceBounds = useMemo(() => {
        const prices = quotes
            .map(item => item.quote?.c)
            .filter(price => typeof price === 'number');
        if (prices.length === 0) return { min: 0, max: 1000 };
        return { min: Math.floor(Math.min(...prices)), max: Math.ceil(Math.max(...prices)) };
    }, [quotes]);

    const stats = useMemo(() => {
        const prices = quotes
            .map(item => item.quote?.c)
            .filter(price => typeof price === 'number');
        if (prices.length === 0) return null;
        const min = Math.min(...prices);
        const max = Math.max(...prices);
        const avg = prices.reduce((sum, price) => sum + price, 0) / prices.length;
        return { min, max, avg };
    }, [quotes]);

    const [minPrice, setMinPrice] = useState(priceBounds.min);
    const [maxPrice, setMaxPrice] = useState(priceBounds.max);

    useEffect(() => {
        setMinPrice(priceBounds.min);
        setMaxPrice(priceBounds.max);
    }, [priceBounds.min, priceBounds.max]);

    useEffect(() => {
        const filtered = quotes.filter(item => {
            const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
            const price = item.quote?.c;
            const matchesPrice = price == null || (price >= minPrice && price <= maxPrice);
            return matchesSearch && matchesPrice;
        });
        onFilter(filtered);
    }, [quotes, searchTerm, minPrice, maxPrice, onFilter]);

    const handleMinChange = (event) => {
        setMinPrice(Math.min(Number(event.target.value), maxPrice - 1));
    };

    const handleMaxChange = (event) => {
        setMaxPrice(Math.max(Number(event.target.value), minPrice + 1));
    };

    const span = priceBounds.max - priceBounds.min || 1;
    const minPercent = ((minPrice - priceBounds.min) / span) * 100;
    const maxPercent = ((maxPrice - priceBounds.min) / span) * 100;

    return (
        <div className='topbar-container'>
            <div className='topbar-stats'>
                <div className='stat-tile'>
                    <span className='stat-label'>Lowest price</span>
                    <span className='stat-value'>{stats ? `$${stats.min.toFixed(2)}` : '—'}</span>
                </div>
                <div className='stat-tile'>
                    <span className='stat-label'>Average price</span>
                    <span className='stat-value'>{stats ? `$${stats.avg.toFixed(2)}` : '—'}</span>
                </div>
                <div className='stat-tile'>
                    <span className='stat-label'>Highest price</span>
                    <span className='stat-value'>{stats ? `$${stats.max.toFixed(2)}` : '—'}</span>
                </div>
                <div className='stat-tile'>
                    <span className='stat-label'>Most Traded</span>
                    <span className='stat-value'>Micron</span>
                </div>
            </div>
            <div className='topbar-filters'>
                <input
                    className='search-input'
                    type='text'
                    placeholder='Search for a stock'
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                />
                <div className='price-filter'>
                    <div className='price-filter-label'>
                        <span>${minPrice}</span>
                        <span>${maxPrice}</span>
                    </div>
                    <div className='range-slider'>
                        <div className='range-slider-base' />
                        <div
                            className='range-slider-highlight'
                            style={{ left: `${minPercent}%`, right: `${100 - maxPercent}%` }}
                        />
                        <input
                            type='range'
                            min={priceBounds.min}
                            max={priceBounds.max}
                            value={minPrice}
                            onChange={handleMinChange}
                        />
                        <input
                            type='range'
                            min={priceBounds.min}
                            max={priceBounds.max}
                            value={maxPrice}
                            onChange={handleMaxChange}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
