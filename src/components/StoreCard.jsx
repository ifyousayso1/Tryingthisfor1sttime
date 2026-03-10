import React from 'react';
import { Star, MapPin } from 'lucide-react';

export default function StoreCard({ store, onSelect }) {
  return (
    <div
      onClick={onSelect}
      className="bg-white rounded-lg shadow-md hover:shadow-xl transition cursor-pointer overflow-hidden"
    >
      <div className="bg-gradient-to-r from-chai-600 to-chai-800 h-32 flex items-center justify-center text-6xl">
        ☕
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-800 line-clamp-1">{store.name}</h3>
        <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
          <MapPin size={14} /> {store.city} • {store.chaiType}
        </p>
        <p className="text-xs text-gray-500 mt-1 line-clamp-2">{store.description}</p>
        <div className="flex items-center gap-2 mt-3">
          <div className="flex text-yellow-500">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={16}
                fill={i < Math.floor(store.rating) ? 'currentColor' : 'none'}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600 font-semibold">
            {store.rating.toFixed(1)} ({store.reviewCount})
          </span>
        </div>
      </div>
    </div>
  );
}
