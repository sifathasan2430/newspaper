"use client";
import React, { use, useEffect } from 'react';
import { Play, ChevronRight, ChevronLeft } from 'lucide-react';
import axios from 'axios';



const NewspaperLanding = ({data}) => {

  const [newsData, setNewsData] = React.useState([]);
  const [error, setError] = React.useState(null);
  useEffect(() => {
    const fetchNewsData = async () => {
      try {
        const response = await axios.get('https://news-server.ubautomation.com/api/v1/home');
        const data = await response.data;
        setNewsData(data);
      } catch (error) {
        setError('Failed to fetch news data.');
      }
    }
    fetchNewsData()
  }, []);
 
 

if (!newsData || newsData.length === 0) return <div>Loading...</div>;

const topNews=newsData?.data && newsData?.data?.top_news

const topNews1=topNews[0]
const topNews2=topNews[1]
const topNews3=topNews[2]
const topNews4=topNews[3]


  return (
 <div className="bg-[#fcfcfc] min-h-screen text-slate-900 font-sans p-4 md:p-8">
      {/* --- TOP NEWS SECTION --- */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 border-b border-slate-200 pb-12">
        
        {/* Top News 1: The Main Feature */}
        <article className="lg:col-span-6 flex flex-col gap-4">
          <span className="text-red-600 font-bold text-xs tracking-widest uppercase">{topNews1?.tags[0]}</span>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-black leading-tight">
            {topNews1?.title}
          </h1>
          <div className="relative group overflow-hidden">
            <img 
              src={topNews1?.image} 
              alt="Feature" 
              className="w-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
        </article>

        {/* Top News 2 & 3: Middle Column */}
        <div className="lg:col-span-3 flex flex-col gap-8 border-l border-slate-200 lg:pl-8">
          <article className="group">
            <img src={topNews2?.image} className="w-full mb-3" alt="AI News" />
            <span className="text-blue-600 font-bold text-[10px] tracking-widest uppercase">{topNews2?.tags[0]}</span>
            <h2 className="font-serif text-xl font-bold group-hover:underline mt-1">
           {topNews2.title}
            </h2>
            <p className="text-sm text-slate-500 mt-2">{topNews2.summary}</p>
          </article>

          <article className="border-t border-slate-100 pt-6 group">
           <img src={topNews3?.image} alt="Trump" />
            <span className="text-red-600 font-bold text-[10px] tracking-widest uppercase">{topNews3?.tags[0]}</span>
            <h2 className="font-serif text-xl font-bold group-hover:underline mt-1">
            {topNews3.title}
            </h2>
            <p className="text-sm text-slate-500 mt-2">{topNews3.summary}</p>
          </article>
        </div>

        {/* Top News 4: Data & Reform */}
        <div className="lg:col-span-3 bg-slate-50 px-6 flex flex-col justify-between">
          
         <article className="border-t border-slate-100  group">
           <img src={topNews4?.image} alt="Trump" />
            <span className="text-red-600 font-bold text-[10px] tracking-widest uppercase">{topNews4?.tags[0]}</span>
            <h2 className="font-serif text-xl font-bold group-hover:underline mt-1">
            {topNews4.title}
            </h2>
            <p className="text-sm text-slate-500 mt-2">{topNews4.summary}</p>
          </article>
          
            </div>
      </div>

      {/* --- LATEST NEWS SECTION --- */}
      <div className="max-w-7xl mx-auto py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {newsData?.data && newsData?.data?.latest_news.map((news, i) => (
            <article key={i} className="flex flex-col gap-3">
              <img src={news.image} className="w-full aspect-video object-cover" alt={news.title} />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{news.tag}</span>
              <h4 className="font-serif text-lg font-bold leading-snug hover:text-red-600 cursor-pointer">
                {news.title}
              </h4>
                  <p className="text-sm text-slate-500 mt-2">{news.summary}</p>
            </article>
          ))}
        </div>
      </div>

      {/* --- TRENDING NEWS (VIDEO CAROUSEL) --- */}
      <section className="bg-slate-900 -mx-4 md:-mx-8 p-8 md:p-16 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-serif font-bold italic">Trending News</h2>
              <p className="text-slate-400 text-sm">Visual stories from our correspondents</p>
            </div>
            <div className="flex gap-2">
              <button className="p-2 border border-slate-700 hover:bg-slate-800"><ChevronLeft size={20}/></button>
              <button className="p-2 border border-slate-700 hover:bg-slate-800"><ChevronRight size={20}/></button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {newsData?.data && newsData?.data?.trending_news.map((item) => (
              <div key={item.id} className="relative group cursor-pointer overflow-hidden">
                <img src={item.image} alt="Video" className="w-full h-80 object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent p-4 flex flex-col justify-end">
                  <div className="mb-2 bg-white/20 backdrop-blur-md w-8 h-8 rounded-full flex items-center justify-center">
                    <Play size={14} fill="white" />
                  </div>
                  <h5 className="text-sm font-bold leading-tight">{item.title}</h5>
                  <span className="text-[10px] text-slate-400 mt-2">2:53 • Video</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default NewspaperLanding;