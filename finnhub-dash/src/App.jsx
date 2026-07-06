import {useState, useCallback} from 'react';
import DataRows from './Components/DataRows';
import TopBar from './Components/TopBar';
import Sidebar from './Components/Sidebar';
import './App.css';

export default function App() {
  const [quotes, setQuotes] = useState([]);
  const [visibleQuotes, setVisibleQuotes] = useState([]);

  const handleQuotesLoaded = useCallback((loadedQuotes) => {
    setQuotes(loadedQuotes);
    setVisibleQuotes(loadedQuotes);
  }, []);

  const handleSearch = (filteredQuotes) => {
    setVisibleQuotes(filteredQuotes);
  };

  return (
    <div className='app-layout'>
      <div className='app-top'>
        <TopBar/>
        <Sidebar quotes={quotes} onSearch={handleSearch}/>
      </div>
      <DataRows quotes={visibleQuotes} onQuotesLoaded={handleQuotesLoaded}/>
    </div>
  )
}