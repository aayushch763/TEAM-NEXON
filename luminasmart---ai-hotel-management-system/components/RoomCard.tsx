
import React from 'react';
import { Room } from '../types';

interface RoomCardProps {
  room: Room;
  onBook: (room: Room) => void;
}

const RoomCard: React.FC<RoomCardProps> = ({ room, onBook }) => {
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300 group">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={room.image} 
          alt={room.type} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-indigo-700 shadow-sm">
          {room.status}
        </div>
        {room.currentPrice > room.basePrice && (
            <div className="absolute bottom-3 left-3 bg-amber-500 text-white px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
                High Demand
            </div>
        )}
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-bold text-lg text-slate-800">{room.type}</h3>
            <p className="text-xs text-slate-500">Room #{room.number}</p>
          </div>
          <div className="text-right">
            <p className="text-indigo-600 font-bold text-xl">${room.currentPrice}</p>
            <p className="text-[10px] text-slate-400">per night</p>
          </div>
        </div>
        
        <p className="text-sm text-slate-600 mb-4 line-clamp-2">{room.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {room.amenities.map((a, i) => (
            <span key={i} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded-md">{a}</span>
          ))}
        </div>

        <button 
          onClick={() => onBook(room)}
          className="w-full py-3 bg-indigo-600 text-white rounded-2xl font-semibold hover:bg-indigo-700 active:scale-95 transition-all shadow-lg shadow-indigo-100"
        >
          Reserve Now
        </button>
      </div>
    </div>
  );
};

export default RoomCard;
