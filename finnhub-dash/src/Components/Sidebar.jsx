import { useState } from 'react';
import './Sidebar.css'

export default function Sidebar({ quotes, onSearch }) {
    const [searchTerm, setSearchTerm] = useState('');

    const searchStocks = (event) => {
        const value = event.target.value;
        setSearchTerm(value);
        const filtered = quotes.filter(item =>
            item.name.toLowerCase().includes(value.toLowerCase())
        );
        onSearch(filtered);
    }

    return (
        <div className='sidebar-container'>
            <h2>Search</h2>
            <input
            className='search-input'
            type='text' placeholder='Search for a stock'
            value={searchTerm}
            onChange={searchStocks}
            />
        </div>
    )
}