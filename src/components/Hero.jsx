import React from 'react';

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-chai-700 via-chai-800 to-chai-900 text-white py-16 text-center">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-5xl md:text-6xl font-bold mb-4">
          Find Your Perfect Cup of Chai
        </h2>
        <p className="text-xl md:text-2xl text-chai-100 mb-2">
          Discover, rate, and review the best chai stalls across India
        </p>
        <div className="flex justify-center gap-8 mt-8 text-sm md:text-base">
          <div>
            <p className="text-3xl font-bold text-yellow-400">5K+</p>
            <p className="text-chai-200">Chai Stalls</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-yellow-400">50K+</p>
            <p className="text-chai-200">Chai Lovers</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-yellow-400">100K+</p>
            <p className="text-chai-200">Reviews</p>
          </div>
        </div>
      </div>
    </section>
  );
}
