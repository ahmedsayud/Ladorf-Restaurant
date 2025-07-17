import React from 'react';
import { MapPin, Phone } from 'lucide-react';

const landlineNumbers = [
  '0502351216',
  '0502355584',
];

const colorizeNumber = (number: string) => {
  // كل رقمين لون مختلف (أسود ثم #9e803c)
  const colors = ['#000', '#9e803c'];
  return (
    <span dir="ltr" className="tracking-widest font-extrabold text-lg md:text-xl">
      {number.match(/.{1,2}/g)?.map((pair, idx) => (
        <span key={idx} style={{ color: colors[idx % 2] }}>{pair}</span>
      ))}
    </span>
  );
};

const ContactPage = () => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#9e803c] to-white">
    <div className="max-w-md w-full bg-white/90 rounded-lg shadow-2xl p-8 text-center space-y-6 backdrop-blur-md">
      <h1 className="text-2xl font-bold mb-4 text-ladorf-800">تواصل معنا</h1>
      <div className="flex items-start justify-center space-x-2 space-x-reverse  ">
        <MapPin className="h-5 w-5 text-ladorf-800 mt-1 flex-shrink-0" />
        <a
          href="https://maps.app.goo.gl/j1MZoCWf2xqyGrdc6"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-700 hover:text-ladorf-800 text-sm"
        >
          المنصورة – حي الجامعة – شارع الإيمان – متفرع من شارع جيهان
        </a>
      </div>
      <div className="flex items-center justify-center space-x-2 space-x-reverse">
        <Phone className="h-5 w-5 text-ladorf-800" />
        <a
          href="https://wa.me/201020565509"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-700 hover:text-ladorf-800 text-base font-semibold text-xl"
          dir="ltr"
        >
          01020565509
        </a>
      </div>
      <div className="flex flex-col items-center gap-2">
        {landlineNumbers.map((num, i) => (
          <div key={i} className="flex items-center justify-center space-x-2 space-x-reverse">
            <span className="text-xl">☎️</span>
            {colorizeNumber(num)}
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default ContactPage; 