import React from 'react';
import { Instagram, ArrowUpRight } from 'lucide-react';

export const InstagramSection: React.FC = () => {
  const instaPosts = [
    {
      img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=600&q=80',
      likes: '428',
      tag: '@linenshome.lingedemaison',
    },
    {
      img: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80',
      likes: '312',
      tag: '@linenshome.lingedemaison',
    },
    {
      img: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=600&q=80',
      likes: '519',
      tag: '@linenshome.lingedemaison',
    },
    {
      img: 'https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?auto=format&fit=crop&w=600&q=80',
      likes: '284',
      tag: '@linenshome.lingedemaison',
    },
    {
      img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80',
      likes: '640',
      tag: '@linenshome.lingedemaison',
    },
  ];

  return (
    <section className="py-16 bg-[#3A2D1F] text-[#FDFBF7] overflow-hidden border-t border-[#2D2926]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 text-center sm:text-left">
          <div>
            <div className="inline-flex items-center gap-2 text-amber-200 text-xs font-bold uppercase tracking-[0.25em] mb-1">
              <Instagram className="w-4 h-4 text-[#8B5E3C]" />
              <span>Suivez notre univers</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif italic font-bold text-white">
              #LinensHomeMaroc sur Instagram
            </h2>
          </div>

          <a
            href="https://www.instagram.com/linenshome.lingedemaison/"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 bg-[#8B5E3C] hover:bg-[#A3704C] text-white text-[10px] font-bold uppercase tracking-[0.2em] transition-all flex items-center gap-2 shadow-md shrink-0"
          >
            <span>@linenshome.lingedemaison</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Photos Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {instaPosts.map((post, i) => (
            <a
              key={i}
              href="https://www.instagram.com/linenshome.lingedemaison/"
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square overflow-hidden bg-[#2D2926] border border-[#4A3B2C]"
            >
              <img
                src={post.img}
                alt=""
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-[#3A2D1F]/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-3 text-center">
                <Instagram className="w-6 h-6 text-amber-200 mb-1" />
                <span className="text-xs font-bold text-white">♥ {post.likes}</span>
                <span className="text-[10px] text-[#D6CDC1] mt-1 font-light tracking-wider">{post.tag}</span>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};
