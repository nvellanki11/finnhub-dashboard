import {useState, useCallback} from 'react';
import DataRows from './Components/DataRows';
import TopBar from './Components/TopBar';
import Details from './Components/Details';
import './App.css';
import { Routes, Route } from 'react-router';

export default function App() {
  const [quotes, setQuotes] = useState([]);
  const [visibleQuotes, setVisibleQuotes] = useState([]);
  const [selectedStock, setSelectedStock] = useState(null);

  const handleQuotesLoaded = useCallback((loadedQuotes) => {
    setQuotes(loadedQuotes);
    setVisibleQuotes(loadedQuotes);
  }, []);

  const handleFilter = useCallback((filteredQuotes) => {
    setVisibleQuotes(filteredQuotes);
  }, []);

  return (
    <div className='app-layout'>
      <div className='app-top'>
        <TopBar quotes={quotes} onFilter={handleFilter}/>
      </div>
      <DataRows quotes={visibleQuotes} onQuotesLoaded={handleQuotesLoaded} onSelectStock={setSelectedStock}/>
        <Routes>
          <Route path="/details" element={<Details stock={selectedStock}/>} />
        </Routes>
    </div>
  )
}