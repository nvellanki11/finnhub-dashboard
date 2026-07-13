import {useState, useEffect} from 'react';
import './About.css'

export default function About() {

    return (
        <div className='container'>
            <div className="data-origin">
                <h2>Data From Finnhub.io Quote API</h2>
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