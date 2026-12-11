import React from 'react';
import { ShieldCheck, MapPin, ShoppingBag, Layers } from 'lucide-react';

const FeatureBar = () => {
  const valueProps = [
    {
      icon: ShieldCheck,
      title: 'Quality Products',
      desc: '100% Genuine SG, SS, Yonex, Nivia & Puma equipment',
    },
    {
      icon: MapPin,
      title: 'Trusted Local Store',
      desc: 'Serving athletes in Arvi, Wardha & Pan-India with pride',
    },
    {
      icon: ShoppingBag,
      title: 'Easy Shopping',
      desc: 'Instant UPI, doorstep delivery & store pickup options',
    },
    {
      icon: Layers,
      title: 'Wide Sports Collection',
      desc: 'Cricket, Football, Badminton, Tennis, Fitness & Shoes',
    },
  ];

  return (
    <section className="bg-zinc-950 border-b border-zinc-850 py-5 sm:py-8 px-3 sm:px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
        {valueProps.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-zinc-900/40 border border-zinc-850/60"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0 text-brand-red">
                <Icon className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <h4 className="font-athletic text-sm sm:text-base font-bold uppercase tracking-wide text-white">
                  {item.title}
                </h4>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FeatureBar;
