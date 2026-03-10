import React, { useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';
import Header from './components/Header';
import Hero from './components/Hero';
import Browse from './components/Browse';
import Auth from './components/Auth';
import StoreDetail from './components/StoreDetail';
import AddStoreModal from './components/AddStoreModal';

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedStore, setSelectedStore] = useState(null);
  const [showAddStore, setShowAddStore] = useState(false);
  const [stores, setStores] = useState([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-chai-50 to-orange-50">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-spin-slow">☕</div>
          <p className="text-chai-800 font-semibold">Loading ChaiSpot...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-chai-50 to-orange-50">
      {!user ? (
        <Auth onAuthSuccess={() => {}} />
      ) : (
        <>
          <Header user={user} onAddStoreClick={() => setShowAddStore(true)} />
          <main>
            <Hero />
            <Browse
              user={user}
              stores={stores}
              onSelectStore={setSelectedStore}
              onAddStore={() => setShowAddStore(true)}
              setStores={setStores}
            />
          </main>
          {selectedStore && (
            <StoreDetail
              store={selectedStore}
              user={user}
              onClose={() => setSelectedStore(null)}
              onStoreUpdate={(updatedStore) => {
                setStores(stores.map(s => s.id === updatedStore.id ? updatedStore : s));
              }}
            />
          )}
          {showAddStore && (
            <AddStoreModal
              user={user}
              onClose={() => setShowAddStore(false)}
              onStoreAdded={(newStore) => {
                setStores([...stores, newStore]);
                setShowAddStore(false);
              }}
            />
          )}
        </>
      )}
    </div>
  );
}
