
import React, { useState, useMemo } from 'react';
import { ROOMS } from '../constants';
import RoomCard from '../components/RoomCard';
import { Room } from '../types';

const BookingFlow: React.FC = () => {
  const [step, setStep] = useState(1);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [dates, setDates] = useState({ checkIn: '', checkOut: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const filteredRooms = useMemo(() => {
    return ROOMS.filter(room => 
      room.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      room.amenities.some(a => a.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [searchTerm]);

  const handleBook = (room: Room) => {
    if (!dates.checkIn || !dates.checkOut) {
      alert("Please select check-in and check-out dates first.");
      return;
    }
    setSelectedRoom(room);
    setStep(2);
  };

  const calculateNights = () => {
    if (!dates.checkIn || !dates.checkOut) return 1;
    const start = new Date(dates.checkIn);
    const end = new Date(dates.checkOut);
    const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  };

  const nights = calculateNights();

  const handleSearch = () => {
    setIsSearching(true);
    setTimeout(() => setIsSearching(false), 800);
  };

  const confirmBooking = () => {
    alert(`Success! Your stay for ${nights} nights at ${selectedRoom?.type} has been reserved. Check your email for confirmation.`);
    setStep(1);
    setSelectedRoom(null);
  };

  return (
    <div className="max-w-6xl mx-auto py-8">
      {step === 1 && (
        <div className="space-y-8 animate-fade-in">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 bg-indigo-600 p-8 rounded-[40px] text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
            <div className="space-y-2 relative z-10">
              <h1 className="text-4xl font-extrabold tracking-tight">Find Your Sanctuary</h1>
              <p className="text-indigo-100 max-w-md">Real-time dynamic pricing is active. Prices may vary based on occupancy.</p>
            </div>
            <div className="flex flex-wrap gap-4 bg-white/10 p-4 rounded-3xl backdrop-blur-md relative z-10 border border-white/10">
              <div className="flex flex-col">
                <label className="text-[10px] font-bold uppercase tracking-widest text-indigo-200 mb-1">Check In</label>
                <input 
                  type="date" 
                  value={dates.checkIn}
                  onChange={(e) => setDates({...dates, checkIn: e.target.value})}
                  className="bg-transparent border-none text-white text-sm focus:ring-0 cursor-pointer" 
                />
              </div>
              <div className="w-px h-10 bg-white/20 hidden lg:block"></div>
              <div className="flex flex-col">
                <label className="text-[10px] font-bold uppercase tracking-widest text-indigo-200 mb-1">Check Out</label>
                <input 
                  type="date" 
                  value={dates.checkOut}
                  onChange={(e) => setDates({...dates, checkOut: e.target.value})}
                  className="bg-transparent border-none text-white text-sm focus:ring-0 cursor-pointer" 
                />
              </div>
              <div className="w-px h-10 bg-white/20 hidden lg:block"></div>
              <div className="flex flex-col min-w-[150px]">
                <label className="text-[10px] font-bold uppercase tracking-widest text-indigo-200 mb-1">Room Type</label>
                <input 
                  type="text" 
                  placeholder="Any suite..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-transparent border-none text-white text-sm focus:ring-0 placeholder:text-indigo-300" 
                />
              </div>
              <button 
                onClick={handleSearch}
                className="px-8 py-3 bg-white text-indigo-600 rounded-2xl font-bold hover:bg-indigo-50 transition-all shadow-lg active:scale-95 flex items-center gap-2"
              >
                {isSearching ? <span className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></span> : 'Search'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredRooms.length > 0 ? (
              filteredRooms.map(room => (
                <RoomCard key={room.id} room={room} onBook={handleBook} />
              ))
            ) : (
              <div className="col-span-full py-20 text-center">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-xl font-bold text-slate-400">No rooms match your search</h3>
                <p className="text-slate-300">Try adjusting your filters or dates.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {step === 2 && selectedRoom && (
        <div className="animate-fade-in max-w-2xl mx-auto">
          <button onClick={() => setStep(1)} className="mb-6 text-indigo-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
            ← Back to Rooms
          </button>
          
          <div className="bg-white rounded-[40px] p-10 border border-slate-200 shadow-xl space-y-8">
            <h2 className="text-3xl font-extrabold text-slate-900">Complete Your Reservation</h2>
            
            <div className="flex gap-6 items-center p-6 bg-slate-50 rounded-3xl border border-slate-100">
              <img src={selectedRoom.image} className="w-24 h-24 rounded-2xl object-cover shadow-sm" alt={selectedRoom.type} />
              <div className="flex-1">
                <div className="flex justify-between">
                   <h3 className="font-bold text-xl">{selectedRoom.type}</h3>
                   <span className="text-indigo-600 font-bold">${selectedRoom.currentPrice} <span className="text-[10px] text-slate-400 font-normal">/ Night</span></span>
                </div>
                <p className="text-slate-500 text-sm">Room #{selectedRoom.number} • {nights} {nights === 1 ? 'Night' : 'Nights'}</p>
                <div className="flex gap-2 mt-2">
                   {selectedRoom.amenities.slice(0, 2).map((a, i) => (
                     <span key={i} className="text-[9px] bg-white border border-slate-200 px-2 py-0.5 rounded text-slate-500">{a}</span>
                   ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Check-in</label>
                <div className="p-3 bg-slate-50 rounded-xl font-semibold text-slate-700">{dates.checkIn}</div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Check-out</label>
                <div className="p-3 bg-slate-50 rounded-xl font-semibold text-slate-700">{dates.checkOut}</div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-slate-800 flex items-center gap-2">
                <span>💳</span> Payment Details
              </h4>
              <div className="grid grid-cols-2 gap-4">
                 <input placeholder="Cardholder Name" className="col-span-2 bg-slate-100 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500" />
                 <input placeholder="Card Number" className="col-span-2 bg-slate-100 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500" />
                 <input placeholder="MM/YY" className="bg-slate-100 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500" />
                 <input placeholder="CVV" className="bg-slate-100 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500" />
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <div className="flex justify-between mb-2">
                <span className="text-slate-500">Accommodation ({nights} nights)</span>
                <span className="font-bold">${selectedRoom.currentPrice * nights}</span>
              </div>
              <div className="flex justify-between mb-6">
                <span className="text-slate-500">Resort Taxes & Service</span>
                <span className="font-bold">$45.00</span>
              </div>
              <div className="flex justify-between items-center bg-indigo-50 p-6 rounded-3xl mb-8 border border-indigo-100">
                <div className="flex flex-col">
                  <span className="text-indigo-700 font-bold text-sm">Total Due</span>
                  <span className="text-slate-400 text-[10px]">Fully refundable until 48h before arrival</span>
                </div>
                <span className="text-indigo-700 font-extrabold text-3xl">${selectedRoom.currentPrice * nights + 45}</span>
              </div>
              
              <button 
                onClick={confirmBooking}
                className="w-full py-5 bg-indigo-600 text-white rounded-[24px] font-bold text-xl hover:bg-indigo-700 shadow-2xl shadow-indigo-200 transition-all active:scale-[0.98] flex items-center justify-center gap-3"
              >
                <span>Confirm & Pay Securely</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingFlow;
