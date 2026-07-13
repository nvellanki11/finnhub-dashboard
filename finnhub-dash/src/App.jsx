import {useState, useCallback} from 'react';
import DataRows from './Components/DataRows';
import TopBar from './Components/TopBar';
import Details from './Components/Details';
import About from './Components/About';
import Sidebar from './Components/Sidebar';
import './App.css';
import { Routes, Route } from 'react-router';

export default function App() {
  const [quotes, setQuotes] = useState([]);
  const [visibleQuotes, setVisibleQuotes] = useState([]);

  const handleQuotesLoaded = useCallback((loadedQuotes) => {
    setQuotes(loadedQuotes);
    setVisibleQuotes(loadedQuotes);
  }, []);

  const handleFilter = useCallback((filteredQuotes) => {
    setVisibleQuotes(filteredQuotes);
  }, []);

  return (
    <div className='app-shell'>
      <Sidebar/>
      <div className='app-layout'>
        <Routes>
          <Route path="/" element={
            <>
              <div className='app-top'>
                <TopBar quotes={quotes} onFilter={handleFilter}/>
              </div>
              <DataRows quotes={visibleQuotes} onQuotesLoaded={handleQuotesLoaded}/>
            </>
          } />
          <Route path="/details/:stockSymbol" element={<Details quotes={quotes}/>} />
          <Route path="/about" element={<About/>} />
        </Routes>
      </div>
    </div>
  )
}