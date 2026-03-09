import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const mockEvents = [
  { eventId: 1, title: 'مزاد إيجي هورسياس الماسي', startDate: '2025-10-12', location: 'القاهرة - مصر', description: 'مزاد لبيع الخيول العربية الأصيلة ونخبة من الأبطال.' },
  { eventId: 2, title: 'بطولة المراسم رباب', startDate: '2025-10-09', location: 'الجيزة - سقارة', description: 'بطولة دولية لجمال الخيول العربية برعاية مزرعة رباب.' },
  { eventId: 3, title: 'North Coast Championship', startDate: '2025-07-10', location: 'الساحل الشمالي', description: 'Arabian Horses Championship at the heart of North Coast.' }
];

const Auctions = () => {
  return (
    <>
      <style>{`
        @keyframes fadeUpHeavy { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-heavy { animation: fadeUpHeavy 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards; opacity: 0; }
        .bg-pattern {
          background-image: url('https://www.transparenttextures.com/patterns/arabesque.png');
        }
      `}</style>

      {/* الحاوية الرئيسية مع النقشة الخلفية */}
      <div className="bg-[#FAF9F6] dark:bg-gray-950 min-h-screen text-right font-sans transition-colors duration-500 relative overflow-x-hidden" dir="rtl">
        
        {/* طبقة النقشة الخلفية (Pattern Layer) */}
        <div className="absolute inset-0 bg-pattern opacity-[0.03] dark:opacity-[0.05] pointer-events-none"></div>

        <Navbar />

        <section className="relative z-10 container mx-auto px-4 lg:px-16 pt-28 pb-12 text-center animate-fade-heavy">
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-4 relative inline-block">
            المزادات والفعاليات
            <span className="absolute -bottom-3 right-0 w-1/2 h-1.5 bg-emerald-600 rounded-full"></span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-6 font-bold text-lg">تابعي أحدث فعاليات ومزادات الخيل العربية الأصيلة</p>
        </section>

        <section className="relative z-10 container mx-auto px-4 lg:px-16 pb-24">
          <div className="max-w-5xl mx-auto space-y-8">
            {mockEvents.map((event, index) => (
              <div 
                key={event.eventId} 
                className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-[2.5rem] p-6 md:p-8 flex flex-col md:flex-row items-center gap-8 shadow-xl border border-white dark:border-gray-800 hover:shadow-2xl transition-all duration-500 group animate-fade-heavy"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* التاريخ */}
                <div className="w-28 h-28 md:w-32 md:h-32 bg-emerald-50 dark:bg-emerald-900/30 rounded-[2rem] flex flex-col items-center justify-center border-2 border-emerald-100 dark:border-emerald-800 transition-transform group-hover:scale-105">
                  <span className="text-3xl md:text-4xl font-black text-emerald-700 dark:text-emerald-400 leading-none">{new Date(event.startDate).getDate()}</span>
                  <span className="text-sm md:text-base font-black text-emerald-900 dark:text-emerald-200 mt-1 uppercase">{new Date(event.startDate).toLocaleString('ar-EG', { month: 'short' })}</span>
                </div>

                {/* التفاصيل */}
                <div className="flex-1 text-center md:text-right">
                  <h3 className="text-2xl font-black text-gray-900 dark:text-white group-hover:text-emerald-600 transition-colors">{event.title}</h3>
                  <div className="mt-3">
                    <p className="text-emerald-800 dark:text-emerald-400 font-bold mb-1">📍 {event.location}</p>
                    <p className="text-gray-400 dark:text-gray-500 text-sm font-medium">{event.description}</p>
                  </div>
                </div>

                <div className="w-full md:w-auto">
                  <Link
                    to={`/auction/${event.eventId}`}
                    className="flex items-center justify-center gap-3 bg-gray-900 dark:bg-emerald-800 hover:bg-emerald-700 text-white px-10 py-4 rounded-2xl font-black text-lg shadow-xl transition-all duration-300 hover:-translate-x-2"
                  >
                    التفاصيل
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
        <Footer />
      </div>
    </>
  );
};

export default Auctions;