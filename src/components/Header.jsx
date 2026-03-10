import React, { useState } from 'react';
import { LogOut, Menu, X, Plus } from 'lucide-react';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';

export default function Header({ user, onAddStoreClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-chai-800 to-chai-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-3xl">☕</span>
          <h1 className="text-2xl font-bold hidden sm:block">ChaiSpot</h1>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <button
            onClick={onAddStoreClick}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition"
          >
            <Plus size={18} /> Add Store
          </button>
          {user && (
            <div className="flex items-center gap-3">
              <span className="text-sm">{user.email}</span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 hover:bg-chai-700 px-3 py-2 rounded transition"
              >
                <LogOut size={18} /> Logout
              </button>
            </div>
          )}
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white hover:bg-chai-700 p-2 rounded"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-chai-900 px-4 py-4 space-y-3 border-t border-chai-700">
          <button
            onClick={() => {
              onAddStoreClick();
              setMobileMenuOpen(false);
            }}
            className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition"
          >
            <Plus size={18} /> Add Store
          </button>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 hover:bg-chai-700 px-3 py-2 rounded transition"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      )}
    </header>
  );
}
