import React from 'react';

const products = [
  { name: 'Aromatherapy Candle', price: '$15', img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80' },
  { name: 'Yoga Mat', price: '$30', img: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80' },
  { name: 'Herbal Tea Set', price: '$22', img: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80' },
  { name: 'Meditation Cushion', price: '$40', img: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80' },
  { name: 'Essential Oil Diffuser', price: '$35', img: 'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?auto=format&fit=crop&w=400&q=80' },
  { name: 'Wellness Journal', price: '$18', img: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80' },
];

const Marketplace = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-200 via-white to-purple-200 px-2 sm:px-4 py-8 sm:py-12 pt-20 sm:pt-24">
      <div className="w-full max-w-8xl bg-white/80 rounded-3xl shadow-2xl p-3 sm:p-8 md:p-12 flex flex-col items-center relative overflow-hidden border border-teal-100 z-10 backdrop-blur-xl">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2 text-center">Wellness Marketplace</h1>
        <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 text-center max-w-xs sm:max-w-md mx-auto">
          Explore our curated selection of wellness products and services.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-8 w-full">
          {products.map((product) => (
            <div key={product.name} className="bg-white rounded-xl shadow p-6 flex flex-col items-center border border-gray-100 hover:shadow-lg transition-all">
              <img src={product.img} alt={product.name} className="w-32 h-32 object-cover rounded-lg mb-4" />
              <h4 className="font-semibold mb-2 text-center">{product.name}</h4>
              <span className="text-teal-600 font-bold mb-2">{product.price}</span>
              <button className="bg-gradient-to-r from-teal-500 to-purple-500 text-white px-6 py-2 rounded-full font-medium shadow hover:from-teal-600 hover:to-purple-600 transition">Buy Now</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Marketplace; 