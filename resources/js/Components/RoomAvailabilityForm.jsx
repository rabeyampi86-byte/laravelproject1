import { useState } from 'react';

export default function RoomAvailabilityForm({ room }) {
  const today = new Date().toISOString().slice(0, 10);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [roomsCount, setRoomsCount] = useState(1);
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState(null);

  async function checkAvailability(event) {
    event.preventDefault();
    setChecking(true);
    setResult(null);

    const params = new URLSearchParams({
      check_in: checkIn,
      check_out: checkOut,
      adults: String(adults),
      children: String(children),
      rooms_count: String(roomsCount),
    });

    try {
      const response = await fetch(`/reservation/availability?${params}`, {
        headers: { Accept: 'application/json' },
      });
      const data = await response.json();

      if (!response.ok) {
        setResult({ available: false, message: data.message || 'Please check your selected dates and guest count.' });
        return;
      }

      const availableRoom = (data.rooms || []).find((item) => item.slug === room.slug);
      setResult(availableRoom
        ? {
            available: true,
            message: `${room.name} is available for ${roomsCount} room${roomsCount > 1 ? 's' : ''} from ${checkIn} to ${checkOut}.`,
            availableRooms: availableRoom.available_rooms,
          }
        : {
            available: false,
            message: `${room.name} is unavailable for these dates or guest requirements. Please try different dates.`,
          });
    } catch (_error) {
      setResult({ available: false, message: 'Unable to check availability right now. Please try again.' });
    } finally {
      setChecking(false);
    }
  }

  const bookingUrl = `/reservation?room=${encodeURIComponent(room.slug)}&check_in=${encodeURIComponent(checkIn)}&check_out=${encodeURIComponent(checkOut)}&adults=${adults}&children=${children}&rooms_count=${roomsCount}`;

  return (
    <div className="p-4 bg-white rounded-1 shadow-sm">
      <h3 className="fs-32 mb-1">{room.currency} {room.price_per_night}</h3>
      <p className="text-muted">per night</p>

      <form onSubmit={checkAvailability}>
        <div className="row g-3">
          <div className="col-sm-6">
            <label className="form-label fw-bold">Check-in</label>
            <input type="date" className="form-control" min={today} value={checkIn} onChange={(event) => { setCheckIn(event.target.value); setResult(null); }} required />
          </div>
          <div className="col-sm-6">
            <label className="form-label fw-bold">Check-out</label>
            <input type="date" className="form-control" min={checkIn || today} value={checkOut} onChange={(event) => { setCheckOut(event.target.value); setResult(null); }} required />
          </div>
          <div className="col-4">
            <label className="form-label fw-bold">Adults</label>
            <input type="number" className="form-control" min="1" max="20" value={adults} onChange={(event) => { setAdults(Number(event.target.value)); setResult(null); }} required />
          </div>
          <div className="col-4">
            <label className="form-label fw-bold">Children</label>
            <input type="number" className="form-control" min="0" max="20" value={children} onChange={(event) => { setChildren(Number(event.target.value)); setResult(null); }} required />
          </div>
          <div className="col-4">
            <label className="form-label fw-bold">Rooms</label>
            <input type="number" className="form-control" min="1" max="10" value={roomsCount} onChange={(event) => { setRoomsCount(Number(event.target.value)); setResult(null); }} required />
          </div>
        </div>

        <button type="submit" className="btn-main w-100 mt-3" disabled={checking || !checkIn || !checkOut}>
          <span>{checking ? 'Checking availability...' : 'Check Availability'}</span>
        </button>
      </form>

      {result && (
        <div className={`alert mt-3 mb-0 ${result.available ? 'alert-success' : 'alert-warning'}`} role="status">
          <strong>{result.available ? 'Available!' : 'Not available'}</strong>
          <div>{result.message}</div>
          {result.available && (
            <a className="btn-main mt-3" href={bookingUrl}><span>Book Now</span></a>
          )}
        </div>
      )}
    </div>
  );
}
