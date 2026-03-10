import React, { useState, useEffect } from 'react';
import { X, Edit2, Trash2, Star, MessageCircle } from 'lucide-react';
import { deleteDoc, doc, collection, query, where, getDocs, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

const SAMPLE_REVIEWS = [
  { id: '1', rating: 5, text: 'Amazing chai! Best in the city.', author: 'John', date: new Date().toLocaleDateString() },
  { id: '2', rating: 4, text: 'Good quality, friendly staff', author: 'Sarah', date: new Date().toLocaleDateString() },
];

export default function StoreDetail({ store, user, onClose, onStoreUpdate }) {
  const [reviews, setReviews] = useState(SAMPLE_REVIEWS);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadReviews();
  }, [store.id]);

  const loadReviews = async () => {
    try {
      const reviewsRef = collection(db, 'reviews');
      const q = query(reviewsRef, where('storeId', '==', store.id));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setReviews(data.length > 0 ? data : SAMPLE_REVIEWS);
    } catch (error) {
      console.log('Using sample reviews:', error);
    }
  };

  const handleAddReview = async (e) => {
    e.preventDefault();
    if (!reviewText.trim()) return;

    setLoading(true);
    try {
      const reviewsRef = collection(db, 'reviews');
      await addDoc(reviewsRef, {
        storeId: store.id,
        rating,
        text: reviewText,
        author: user.displayName || user.email,
        userId: user.uid,
        date: serverTimestamp(),
      });

      setReviewText('');
      setRating(5);
      setShowReviewForm(false);
      await loadReviews();
    } catch (error) {
      console.error('Error adding review:', error);
    }
    setLoading(false);
  };

  const handleDeleteStore = async () => {
    if (!window.confirm('Are you sure you want to delete this store?')) return;

    try {
      await deleteDoc(doc(db, 'stores', store.id));
      onClose();
    } catch (error) {
      console.error('Error deleting store:', error);
    }
  };

  const isStoreOwner = user?.uid === store.createdBy;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-3xl max-h-96 overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-white border-b border-gray-200 flex justify-between items-center p-4 z-10">
          <h2 className="text-2xl font-bold text-gray-800">{store.name}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="bg-gradient-to-r from-chai-600 to-chai-800 h-40 rounded-lg flex items-center justify-center text-7xl">
            ☕
          </div>

          <div className="space-y-2">
            <p className="text-gray-700"><strong>City:</strong> {store.city}</p>
            <p className="text-gray-700"><strong>Address:</strong> {store.address}</p>
            <p className="text-gray-700"><strong>Chai Type:</strong> {store.chaiType}</p>
            <p className="text-gray-700"><strong>Description:</strong> {store.description}</p>
          </div>

          <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
            <div className="flex text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  fill={i < Math.floor(store.rating) ? 'currentColor' : 'none'}
                />
              ))}
            </div>
            <span className="text-lg font-bold text-gray-800">{store.rating.toFixed(1)}</span>
            <span className="text-gray-600">({reviews.length} reviews)</span>
          </div>

          {isStoreOwner && (
            <div className="flex gap-2">
              <button className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition">
                <Edit2 size={16} /> Edit
              </button>
              <button
                onClick={handleDeleteStore}
                className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
              >
                <Trash2 size={16} /> Delete
              </button>
            </div>
          )}

          <div className="border-t pt-4">
            <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
              <MessageCircle size={20} /> Reviews ({reviews.length})
            </h3>

            <div className="space-y-3 max-h-40 overflow-y-auto mb-4">
              {reviews.map(review => (
                <div key={review.id} className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                  <div className="flex justify-between items-start mb-1">
                    <p className="font-semibold text-sm text-gray-800">{review.author}</p>
                    <p className="text-xs text-gray-500">{review.date}</p>
                  </div>
                  <div className="flex text-yellow-500 text-sm mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        fill={i < review.rating ? 'currentColor' : 'none'}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-gray-700">{review.text}</p>
                </div>
              ))}
            </div>

            {user ? (
              showReviewForm ? (
                <form onSubmit={handleAddReview} className="bg-gray-50 p-3 rounded-lg space-y-2">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(i => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setRating(i)}
                        className="text-2xl cursor-pointer hover:scale-110 transition"
                      >
                        {i <= rating ? '★' : '☆'}
                      </button>
                    ))}
                  </div>
                  <textarea
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value.slice(0, 300))}
                    placeholder="Write your review (max 300 characters)..."
                    className="w-full p-2 border border-gray-300 rounded text-sm"
                    rows={3}
                  />
                  <p className="text-xs text-gray-500">{reviewText.length}/300</p>
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      disabled={loading || !reviewText.trim()}
                      className="flex-1 bg-chai-600 text-white px-3 py-2 rounded text-sm hover:bg-chai-700 disabled:opacity-50 transition"
                    >
                      {loading ? 'Posting...' : 'Post Review'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowReviewForm(false)}
                      className="flex-1 bg-gray-400 text-white px-3 py-2 rounded text-sm hover:bg-gray-500 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <button
                  onClick={() => setShowReviewForm(true)}
                  className="w-full bg-chai-600 text-white p-2 rounded hover:bg-chai-700 font-semibold transition"
                >
                  Write a Review
                </button>
              )
            ) : (
              <p className="text-sm text-gray-600 text-center p-2 bg-gray-100 rounded">
                Sign in to write a review
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
