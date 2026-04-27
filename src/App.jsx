import React from 'react';

function App() {
  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0F1021]/40 backdrop-blur-2xl border-b border-white/10 flex justify-between items-center w-full px-6 py-4">
        <div className="flex items-center gap-4">
          <button className="text-cyan-400 active:scale-95 transition-transform">
            <span className="material-symbols-outlined">menu</span>
          </button>
          <h1 className="font-serif text-2xl italic font-light text-white tracking-[0.2em] uppercase">AETHER</h1>
        </div>
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex gap-8 items-center">
            <a className="font-serif text-cyan-400 tracking-widest uppercase hover:text-cyan-300 transition-colors duration-300" href="#">EXPLORE</a>
            <a className="font-serif text-white/60 tracking-widest uppercase hover:text-cyan-300 transition-colors duration-300" href="#">JOURNEYS</a>
            <a className="font-serif text-white/60 tracking-widest uppercase hover:text-cyan-300 transition-colors duration-300" href="#">LOUNGE</a>
          </nav>
          <div className="w-10 h-10 rounded-full border border-white/20 overflow-hidden active:scale-95 transition-transform">
            <img alt="User profile avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLhA-KqTvdBBR41gXRd1Ub_6twThobCJ9omWnaztuoTzDFwLruerh17r-L3jp_iLrgcK8kIX8eQoF2JAgw2X5hrhm_w5pFB3tbOY3bJdCmqywEa6ue1FC7VTMRIG5TQzcvio1GKPVPPCxhe-G_ekux7wzY99h187mqsKuMFB8eKhigzAFcPRdrcNcn5e46i2XUPrtDWyb99YwgXZBscG1Yym3-TqLfRuGdmjPbHrMAFWuTVGFKQPnqE045sX-6fyY1UqZ3d9qKLQ"/>
          </div>
        </div>
      </header>

      <main className="relative pb-32">
        <section className="relative h-[751px] w-full flex items-center px-container-padding overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img className="w-full h-full object-cover" alt="landscape" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpxXOqQChi7GGmiBuVhFslo-Hi6ZZcnrvCFaaXJCgp42s5BkVcjyNshvwyhIn12VJ_zcjNJkFOwnW6jnDoqYFHyjSimWh2HarLLlCfmFEV_m-RI69mdhwRCTntK0k8zMxCA1vmDHnCezlwRY361RqPhFApNHqq_zl1mS9zmlufxOQUo4ydVhgoswkiGAfUCOx_RpPpVFkzSJM1OJDVj3ESsl1NkQGh9owY8Aqy_hxh9HH8uhX4LptjPiLTfQ3DEaY8Zk6SIszuiA"/>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background"></div>
          </div>
          
          <div className="relative z-10 max-w-4xl pt-xl">
            <p className="font-label-lg text-secondary-container mb-xs tracking-widest uppercase">Ethereal Escapes</p>
            <h2 className="font-display-lg text-white mb-lg italic leading-[1.1]">Where to next?</h2>
            
            <div className="glass-panel p-6 rounded-xl flex flex-col md:flex-row gap-gutter items-end shadow-2xl">
              <div className="w-full space-y-2">
                <label className="font-label-sm text-white/50 block">ORIGIN</label>
                <div className="border-b border-white/20 pb-2 flex items-center gap-2">
                  <span className="material-symbols-outlined text-cyan-400">location_on</span>
                  <input className="bg-transparent border-none p-0 text-white placeholder-white/30 focus:ring-0 w-full font-body-lg" placeholder="Reykjavík (KEF)" type="text"/>
                </div>
              </div>
              <div className="w-full space-y-2">
                <label className="font-label-sm text-white/50 block">DESTINATION</label>
                <div className="border-b border-white/20 pb-2 flex items-center gap-2">
                  <span className="material-symbols-outlined text-cyan-400">flight_land</span>
                  <input className="bg-transparent border-none p-0 text-white placeholder-white/30 focus:ring-0 w-full font-body-lg" placeholder="Tokyo (HND)" type="text"/>
                </div>
              </div>
              <div className="w-full space-y-2">
                <label className="font-label-sm text-white/50 block">DATES</label>
                <div className="border-b border-white/20 pb-2 flex items-center gap-2">
                  <span className="material-symbols-outlined text-cyan-400">calendar_today</span>
                  <input className="bg-transparent border-none p-0 text-white placeholder-white/30 focus:ring-0 w-full font-body-lg" placeholder="Oct 12 - Oct 28" type="text"/>
                </div>
              </div>
              <button className="w-full md:w-auto bg-gradient-to-r from-cyan-400 to-indigo-500 text-on-secondary px-lg py-sm rounded-lg font-label-lg hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all active:scale-95 flex items-center justify-center gap-2">
                <span className="material-symbols-outlined">search</span>
                EXPLORE
              </button>
            </div>
          </div>
        </section>

        <section className="mt-lg px-container-padding space-y-lg">
          <div className="flex justify-between items-end">
            <div>
              <h3 className="font-headline-lg text-white">Curated Collections</h3>
              <p className="font-body-md text-on-surface-variant">Exceptional destinations for the discerning traveler.</p>
            </div>
            <button className="font-label-lg text-cyan-400 flex items-center gap-2 hover:gap-3 transition-all">
              VIEW ALL <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter">
            <div className="md:col-span-2 relative group overflow-hidden rounded-xl aurora-glow">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Tokyo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyOxFoEVOBteCp_Ff2QW05f0J2mPucg8r_6_-QD4LQQQ12Ly1yMuGlVII5pSqbTpCqUJ_SdQ-ZFtNcn5crWO3s-Lv8RmKirJpLHJ-9g9EVgxt3_0MYuWkmCibiF1YlsPLxFNjOa7VHui04VuNDnhaLej2MRq15pisusn0aCaHTdJz6CnV_Q9TxUKz-KPJLg-aEhiSZ2AULRHUnvkInv2_ApHZ7ogbNqtjOYEcKRgVhSGUPt89VuMJsU6hLM1hkvwNgRLtrty8A_Q"/>
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-lg w-full">
                <span className="font-label-sm text-cyan-400 bg-cyan-900/40 px-xs py-1 rounded backdrop-blur-md mb-xs inline-block">TRENDING</span>
                <h4 className="font-headline-lg text-white">Tokyo Nocturne</h4>
                <p className="font-body-md text-white/70">A neon-soaked journey through the heart of Japan.</p>
              </div>
            </div>
            
            <div className="relative group overflow-hidden rounded-xl vertical-card-aspect">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Santorini" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOmq1IIkQOycCUAxP3_JNQH3GxhM7N32b1MlCpIbcL2Ul69IjHS9nMeQvwuRrr6lCLqKgn_w2L0PHSCuElW_LWcu4K1o-xyPMnu5AG3EcAkLmVrMg3nKQfgQCDoED2jpITm2jGNDP5BulCL0WwFNmwdoRfEmdspaanj9ABV5Yp7fkw-oAxkNF6T5NTedieTSmj49AZhE82-3CZp3N0202Ttk5PB8Zj2oprHdOX5KWYkIWjTpYYOgdhjAlUNXqpWYjfIG1bbOnDnA"/>
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-md">
                <h4 className="font-headline-md text-white">Santorini</h4>
                <p className="font-label-sm text-cyan-400">GREECE</p>
              </div>
            </div>
            
            <div className="relative group overflow-hidden rounded-xl vertical-card-aspect">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Sydney" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7YWuE75dR73pyD73YleG9ZE8mPuMtJLtQ2NrCgyJZHVjRVpUOOHzVi-MI0Av7UBg2-gE9sVhK-qUg8Hqz56b3EAA7j5PCQeIe4TVg_Lz3-INfanJEsxMeWmUVZMhDTNRUF8EpXUBzTKhLOC2ShW_JNxdCZo97bQwd_Dqxe2RBAleD7gOUZ-pEQGXgWySKzwc6hywG8ROn-34ZWcIrErSfffv1J4Q2DJ6XtHug0YVhm6e5KmAHDQrO1jHyWEza8TJu412UYe4vHQ"/>
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-md">
                <h4 className="font-headline-md text-white">Sydney</h4>
                <p className="font-label-sm text-cyan-400">AUSTRALIA</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-xl px-container-padding">
          <div className="glass-panel p-lg rounded-2xl flex flex-col md:flex-row items-center gap-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[100px]"></div>
            <div className="w-full md:w-1/2 relative">
              <img className="rounded-xl shadow-2xl" alt="Luxury airplane interior" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD614k9rsmKINk6aoVaHFnRwQJir16YqDNsIDdQsRd2scopw988zlnN3lNfGmlLYQshCXGrjlll9smqpVmKJQcBfKTRtyvtZJHiQ2ZFxo5AcYKn8WL0xmYGCyNNtQ5dRsXtxCqNUH7GwgAWPI0GlOBjk8QNScCv6rV06zvl-gzb-9jNRv_QRAL5vPp_AVIfh7hRk73vh9zQYYTgN97NU2-sMoo5fJ7uz-2_IGYTqdMnf6EG6wMGzhbgJtOM2YH-jcv4LclC3LkPmg"/>
            </div>
            <div className="w-full md:w-1/2 space-y-md">
              <h3 className="font-headline-lg italic text-white">The In-Flight Ritual</h3>
              <p className="font-body-lg text-on-surface-variant">Reimagining the sanctuary of flight. Experience bespoke amenities, farm-to-cabin gastronomy, and the silence of the clouds.</p>
              <div className="grid grid-cols-2 gap-md">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-cyan-400">spa</span>
                  <span className="font-label-lg">Wellness Suites</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-cyan-400">restaurant</span>
                  <span className="font-label-lg">Chef's Table</span>
                </div>
              </div>
              <button className="bg-white/5 border border-white/10 px-lg py-sm rounded-lg font-label-lg text-white hover:bg-white/10 transition-all active:scale-95">LEARN MORE</button>
            </div>
          </div>
        </section>
      </main>

      <nav className="fixed bottom-6 left-0 right-0 z-50 flex justify-around items-center h-16 px-4">
        <div className="bg-white/5 backdrop-blur-3xl fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-md rounded-full border border-white/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.8)] shadow-cyan-500/10 flex justify-around items-center h-16">
          <a className="relative flex items-center justify-center text-cyan-400 after:content-[''] after:absolute after:-bottom-2 after:w-1 after:h-1 after:bg-cyan-400 after:rounded-full after:shadow-[0_0_8px_#22d3ee] active:scale-90 transition-all duration-500 hover:text-white" href="#">
            <span className="material-symbols-outlined">explore</span>
          </a>
          <a className="flex items-center justify-center text-white/40 active:scale-90 transition-all duration-500 hover:text-white" href="#">
            <span className="material-symbols-outlined">flight_takeoff</span>
          </a>
          <a className="flex items-center justify-center text-white/40 active:scale-90 transition-all duration-500 hover:text-white" href="#">
            <span className="material-symbols-outlined">confirmation_number</span>
          </a>
          <a className="flex items-center justify-center text-white/40 active:scale-90 transition-all duration-500 hover:text-white" href="#">
            <span className="material-symbols-outlined">person</span>
          </a>
        </div>
      </nav>
    </>
  );
}

export default App;

