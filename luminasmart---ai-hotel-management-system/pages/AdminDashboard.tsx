
import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { ANALYTICS_DATA, MOCK_REVIEWS } from '../constants';
import { analyzeSentiment, getDemandForecast } from '../services/geminiService';
import { Review } from '../types';

const AdminDashboard: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(MOCK_REVIEWS);
  const [forecast, setForecast] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    const loadAI = async () => {
      setIsAnalyzing(true);
      const analyzed = await analyzeSentiment(MOCK_REVIEWS);
      setReviews(analyzed);
      const fc = await getDemandForecast(ANALYTICS_DATA);
      setForecast(fc);
      setIsAnalyzing(false);
    };
    loadAI();
  }, []);

  const stats = [
    { label: 'Total Revenue', value: '$114,300', trend: '+12.5%', color: 'indigo' },
    { label: 'Occupancy Rate', value: '88%', trend: '+4.2%', color: 'emerald' },
    { label: 'Pending Reviews', value: '14', trend: '-2', color: 'amber' },
    { label: 'RevPAR', value: '$342', trend: '+8.1%', color: 'purple' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Executive Dashboard</h1>
          <p className="text-slate-500">Real-time performance and AI-powered insights</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors">Export Report</button>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-semibold shadow-lg shadow-indigo-100">Live View</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <p className="text-sm font-medium text-slate-500 mb-1">{stat.label}</p>
            <div className="flex items-baseline gap-3">
              <h2 className="text-2xl font-bold text-slate-900">{stat.value}</h2>
              <span className={`text-xs font-bold ${stat.trend.startsWith('+') ? 'text-emerald-500' : 'text-rose-500'}`}>
                {stat.trend}
              </span>
            </div>
            <div className="mt-4 h-1 w-full bg-slate-100 rounded-full overflow-hidden">
               <div className={`h-full bg-${stat.color}-500 w-[70%]`}></div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg text-slate-800">Revenue & Occupancy Trend</h3>
            <select className="bg-slate-50 border-none rounded-lg text-xs font-semibold px-3 py-1.5 focus:ring-0">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ANALYTICS_DATA}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                <Area type="monotone" dataKey="occupancy" stroke="#10b981" strokeWidth={2} fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-indigo-600 p-8 rounded-3xl shadow-xl text-white flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🔮</span>
              <h3 className="font-bold text-lg">AI Demand Forecast</h3>
            </div>
            {isAnalyzing ? (
              <div className="space-y-4 animate-pulse">
                <div className="h-20 bg-white/10 rounded-2xl"></div>
                <div className="h-20 bg-white/10 rounded-2xl"></div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex gap-4">
                  {forecast?.predictions?.map((p: any, i: number) => (
                    <div key={i} className="flex-1 bg-white/10 rounded-2xl p-3 text-center">
                      <p className="text-[10px] text-indigo-100 uppercase mb-1">{p.day}</p>
                      <p className="text-xl font-bold">{p.rate}%</p>
                    </div>
                  ))}
                </div>
                <div className="p-4 bg-white/10 rounded-2xl">
                  <p className="text-sm font-medium leading-relaxed italic">
                    "{forecast?.reasoning || 'Analyzing trends based on historical spikes...'}"
                  </p>
                </div>
              </div>
            )}
          </div>
          <button className="mt-8 w-full py-3 bg-white text-indigo-700 rounded-2xl font-bold hover:bg-indigo-50 transition-colors shadow-lg">
            Adjust Dynamic Pricing
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
           <h3 className="font-bold text-lg text-slate-800 mb-6">Sentiment Analysis</h3>
           <div className="space-y-4">
             {reviews.map((rev) => (
               <div key={rev.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-semibold text-sm">{rev.guestName}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                      rev.sentiment === 'Positive' ? 'bg-emerald-100 text-emerald-700' : 
                      rev.sentiment === 'Negative' ? 'bg-rose-100 text-rose-700' : 'bg-slate-200 text-slate-700'
                    }`}>
                      {rev.sentiment || 'Analyzing...'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mb-2 italic">"{rev.comment}"</p>
                  {rev.summary && <p className="text-[10px] text-indigo-600 font-medium">Summary: {rev.summary}</p>}
               </div>
             ))}
           </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
           <h3 className="font-bold text-lg text-slate-800 mb-6">Housekeeping & Ops</h3>
           <div className="space-y-4">
             {['101 - Needs Cleaning', '205 - Deep Cleaning', 'PH-1 - Ready'].map((status, i) => (
               <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${i === 2 ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                    <span className="text-sm font-medium text-slate-700">{status}</span>
                  </div>
                  <button className="text-xs text-indigo-600 font-bold hover:underline">Assign Staff</button>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
