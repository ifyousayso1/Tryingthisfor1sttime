import React, { useState, useEffect } from 'react';
import { Search, Filter } from 'lucide-react';
import { collection, query, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import StoreCard from './StoreCard';

const SAMPLE_STORES = [
  {
    id: '1',
    name: 'Raj Chai Corner',
    city: 'Mumbai',
    locality: 'Grant Road',
    address: 'Grant Road, Mumbai',
    chaiType: 'Masala',
    description: 'Authentic masala chai with perfect spice blend',
    rating: 4.8,
    reviewCount: 24,
    createdBy: 'admin',
    createdDate: new Date(),
  },
  {
    id: '2',
    name: 'Cutting Chai Spot',
    city: 'Delhi',
    locality: 'Connaught Place',
    address: 'CP, Delhi',
    chaiType: 'Cutting',
    description: 'Best cutting chai in town, perfect morning drink',
    rating: 4.6,
    reviewCount: 18,
    createdBy: 'admin',
    createdDate: new Date(),
  },
  {
    id: '3',
    name: 'Chai Adda',
    city: 'Bangalore',
    locality: 'Indiranagar',
    address: 'Indiranagar, Bangalore',
    chaiType: 'Kadak',
    description: 'Strong kadak chai for chai enthusiasts',
    rating: 4.7,
    reviewCount: 15,
    createdBy: 'admin',
    createdDate: new Date(),
  },
];

export default function Browse({ user, stores, onSelectStore, setStores }) {
  const [searchCity, setSearchCity] = useState('');
  const [searchChaiType, setSearchChaiType] = useState('');
  const [sortBy, setSortBy] = useState('rating');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadStores();
  }, []);

  const loadStores = async () => {
    setLoading(true);
    try {
      const storesRef = collection(db, 'stores');
      const q = query(storesRef);
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setStores(data.length > 0 ? data : SAMPLE_STORES);
    } catch (error) {
      console.log('Using sample data:', error);
      setStores(SAMPLE_STORES);
    }
    setLoading(false);
  };

  const filteredStores = stores.filter(store =>
    (searchCity === '' || store.city.toLowerCase().includes(searchCity.toLowerCase())) &&
    (searchChaiType === '' || store.chaiType === searchChaiType)
  ).sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'reviews') return b.reviewCount - a.reviewCount;
    return new Date(b.createdDate) - new Date(a.createdDate);
  });

  const cities = Array.from(new Set(stores.map(s => s.city)));
  const chaiTypes = Array.from(new Set(stores.map(s => s.chaiType)));

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Search City</label>
            <div className="relative">
              <Search size={18} className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Enter city..."
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-chai-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Chai Type</label>
            <select
              value={searchChaiType}
              onChange={(e) => setSearchChaiType(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-chai-600"
            >
              <option value="">All Types</option>
              {chaiTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-chai-600"
            >
              <option value="rating">Highest Rated</option>
              <option value="reviews">Most Reviewed</option>
              <option value="newest">Newest</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Results</label>
            <div className="flex items-center gap-2 p-2 bg-gray-100 rounded-lg">
              <Filter size={18} className="text-gray-600" />
              <span className="font-semibold text-gray-700">{filteredStores.length} stores</span>
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="text-4xl mb-4 animate-spin-slow">☕</div>
          <p className="text-gray-600">Loading chai stalls...</p>
        </div>
      ) : filteredStores.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStores.map(store => (
            <StoreCard
              key={store.id}
              store={store}
              onSelect={() => onSelectStore(store)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg">
          <p className="text-xl text-gray-600">No chai stalls found matching your filters.</p>
          <p className="text-gray-500 mt-2">Try different search criteria or add a new stall!</p>
        </div>
      )}
    </div>
  );
}
