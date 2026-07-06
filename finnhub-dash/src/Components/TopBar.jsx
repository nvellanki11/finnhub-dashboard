import {useState, useEffect} from 'react';
import './TopBar.css'

export default function TopBar() {

    return (
        <div className='topbar-container'>
            <div className="data-origin">
                <h2>Data From: Finnhub.io</h2>
            </div>
            <div className="data-from">
                <h2>Prices Updated in Real Time </h2>
            </div>
            <div className="data-stat">
                <h2>Most Actively Traded Stocks
                    As of 7/4/26 (TradingView)
                </h2>
            </div>
        </div>
    )
}