import HotelLayout from '../../../Layouts/HotelLayout';
import RoomAvailabilityForm from '../../../Components/RoomAvailabilityForm';

export default function RoomSingle({ room = null }) {
  if (!room) {
    return (
      <HotelLayout title="Room not found">
        <section className="section"><div className="container text-center">
          <h1>Room not found</h1>
          <p>This room is not currently available.</p>
          <a className="btn-main" href="/rooms"><span>Browse rooms</span></a>
        </div></section>
      </HotelLayout>
    );
  }

  const image = room.image
    ? (room.image.startsWith('/') ? room.image : `/rivora/${room.image.replace(/^rivora\//, '')}`)
    : '/rivora/images/rooms/1.webp';

  return (
    <HotelLayout title={room.name}>
      <section className="jarallax text-light relative rounded-1 overflow-hidden mt-sm-70 mx-2">
        <img src="/rivora/images/background/1.webp" className="jarallax-img" alt="" />
        <div className="container relative z-2"><div className="row justify-content-center">
          <div className="col-lg-8 text-center"><div className="subtitle id-color mb-2">Enjoy Your Stay</div>
            <h1 className="fs-60 fs-xs-8vw">{room.name}</h1>
          </div>
        </div></div>
        <div className="crumb-wrapper"><ul className="crumb">
          <li><a href="/">Home</a></li><li><a href="/rooms">Rooms</a></li><li className="active">{room.name}</li>
        </ul></div><div className="sw-overlay op-8" />
      </section>

      <section><div className="container"><div className="row g-4 gx-5 align-items-start">
        <div className="col-lg-8">
          <div className="rounded-1 overflow-hidden"><img src={image} className="w-100" alt={room.name} /></div>
          <h2 className="mt-4">About this room</h2>
          <p>{room.description || 'Enjoy a comfortable stay with the facilities and services provided by Rivora.'}</p>
          <div className="row g-3 mt-2">
            <div className="col-sm-4"><strong>Maximum adults</strong><div>{room.max_adults}</div></div>
            <div className="col-sm-4"><strong>Maximum children</strong><div>{room.max_children}</div></div>
            {room.size_sqft && <div className="col-sm-4"><strong>Room size</strong><div>{room.size_sqft} sq ft</div></div>}
            <div className="col-sm-4"><strong>Available inventory</strong><div>{room.inventory}</div></div>
          </div>

          <div className="row g-3 mt-4">
            <div className="col-md-6"><div className="p-3 bg-white rounded-1"><strong>Bed & Comfort</strong><ul className="mb-0 mt-2 ps-3"><li>Premium linens and mattress</li><li>Climate control</li><li>Quiet sleeping environment</li></ul></div></div>
            <div className="col-md-6"><div className="p-3 bg-white rounded-1"><strong>Bathroom</strong><ul className="mb-0 mt-2 ps-3"><li>Private bathroom</li><li>Toiletries and fresh towels</li><li>Walk-in shower</li></ul></div></div>
            <div className="col-md-6"><div className="p-3 bg-white rounded-1"><strong>Connectivity</strong><ul className="mb-0 mt-2 ps-3"><li>Complimentary high-speed Wi-Fi</li><li>Comfortable work space</li><li>Smart TV and entertainment</li></ul></div></div>
            <div className="col-md-6"><div className="p-3 bg-white rounded-1"><strong>Guest Services</strong><ul className="mb-0 mt-2 ps-3"><li>Daily housekeeping</li><li>Room service</li><li>24-hour front desk assistance</li></ul></div></div>
          </div>
        </div>
        <div className="col-lg-4"><RoomAvailabilityForm room={room} /></div>
      </div></div></section>
    </HotelLayout>
  );
}
