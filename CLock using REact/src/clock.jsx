 import './index.css';
import { useEffect, useState } from 'react';

function Clock() {
  const [date, setDate] = useState(new Date()); 
  useEffect(() => {
    const intervalId = setInterval(() => {
      setDate(new Date());
    }, 1000);
    return () => clearInterval(intervalId);
  }, []);

  function formatTime(date) { 
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;


    return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')} ${ampm}`;
  }

  return (
    <div className="container">
      <div className="clock">
        <span>{formatTime(date)}</span>
      </div>
    </div>
  );
}

export default Clock;