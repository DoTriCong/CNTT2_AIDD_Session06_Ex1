import {createRoot} from 'react-dom/client';
import {useState} from 'react';
import BookingForm from './BookingForm.jsx';
import Rooms from './Rooms.jsx';
import MyBookings from './MyBookings.jsx';
import './styles.css';

function App() {
  const [view, setView] = useState('form');
  const [selectedRoomId, setSelectedRoomId] = useState(null);

  const handleBookRoom = (roomId) => {
    setSelectedRoomId(roomId);
    setView('form');
  };

  return (
    <main>
      <nav className="main-nav">
        <button className={view === 'rooms' ? 'nav-active' : ''} onClick={() => setView('rooms')}>Phòng họp</button>
        <button className={view === 'form' ? 'nav-active' : ''} onClick={() => setView('form')}>Đặt phòng</button>
        <button className={view === 'mybookings' ? 'nav-active' : ''} onClick={() => setView('mybookings')}>Lịch của tôi</button>
      </nav>
      {view === 'rooms' && <Rooms onBookRoom={handleBookRoom} />}
      {view === 'form' && (
        <>
          <h1>Đặt phòng họp</h1>
          <BookingForm roomId={selectedRoomId} />
        </>
      )}
      {view === 'mybookings' && <MyBookings onBookRoom={handleBookRoom} />}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
