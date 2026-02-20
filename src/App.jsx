// INPUT UR REACT CODE HERE

import React from 'react';

export default function App() {
  return (
    // Menggunakan Tailwind CSS untuk styling dasar agar posisinya di tengah layar
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-100 text-slate-800 font-sans p-4">
      
      <div className="bg-white p-10 rounded-2xl shadow-xl text-center max-w-md w-full">
        {/* Judul Hello World */}
        <h1 className="text-4xl font-extrabold text-indigo-600 mb-4">
          Hello World! 🚀
        </h1>
        
        {/* Pesan Sambutan */}
        <p className="text-lg text-slate-600 mb-6">
          Selamat datang di aplikasi React perdana Anda.
        </p>

        {/* Tombol Interaktif Sederhana (Opsional) */}
        <button 
          onClick={() => alert('React dengan Vite sangat cepat!')}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-300"
        >
          Klik Saya
        </button>
      </div>
      
    </div>
  );
}