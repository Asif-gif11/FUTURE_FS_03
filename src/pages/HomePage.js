import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className="font-body selection:bg-black selection:text-white bg-surface text-on-background min-h-screen">
      {/* TopNavBar */}
      <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-12 py-6 bg-white/90 dark:bg-black/90 backdrop-blur-xl z-50">
        <Link
          className="text-2xl font-black tracking-tighter text-black dark:text-white"
          to="/"
        >
          AK SMART TV
        </Link>
        <div className="hidden md:flex items-center gap-12">
          <Link
            className="text-gray-500 dark:text-gray-400 font-medium hover:text-black dark:hover:text-white transition-colors duration-300 font-label text-sm label-tracking"
            to="/product/32"
          >
            32"
          </Link>
          <Link
            className="text-gray-500 dark:text-gray-400 font-medium hover:text-black dark:hover:text-white transition-colors duration-300 font-label text-sm label-tracking"
            to="/product/43"
          >
            43"
          </Link>
          <Link
            className="text-gray-500 dark:text-gray-400 font-medium hover:text-black dark:hover:text-white transition-colors duration-300 font-label text-sm label-tracking"
            to="/product/55"
          >
            55"
          </Link>
        </div>
        <div className="flex items-center gap-6">
          <button className="md:hidden text-black dark:text-white">
            <span className="material-symbols-outlined" data-icon="menu">
              menu
            </span>
          </button>
        </div>
      </nav>
      <div className="fixed top-[88px] left-0 right-0 z-40 bg-white/90 dark:bg-black/90 backdrop-blur-xl md:hidden">
        <div className="flex items-center gap-3 px-6 py-3 overflow-x-auto">
          <Link
            className="font-label text-[10px] uppercase tracking-[0.25em] px-4 py-2 rounded-full border border-black/20 text-black dark:text-white whitespace-nowrap"
            to="/product/32"
          >
            32"
          </Link>
          <Link
            className="font-label text-[10px] uppercase tracking-[0.25em] px-4 py-2 rounded-full border border-black/20 text-black dark:text-white whitespace-nowrap"
            to="/product/43"
          >
            43"
          </Link>
          <Link
            className="font-label text-[10px] uppercase tracking-[0.25em] px-4 py-2 rounded-full border border-black/20 text-black dark:text-white whitespace-nowrap"
            to="/product/55"
          >
            55"
          </Link>
        </div>
      </div>

      <main className="pt-16 md:pt-0">
        {/* Hero */}
        <section className="relative overflow-hidden bg-black">
          <div className="absolute inset-0">
            <video
              className="w-full h-full object-cover"
              src="/nature.mp4"
              autoPlay
              muted
              loop
              playsInline
            />
            <div className="absolute inset-0 bg-black/25"></div>
          </div>
          <div className="relative max-w-[1400px] mx-auto px-8 lg:px-16 py-28 lg:py-40">
            <div className="max-w-3xl">
              <p className="font-label text-[10px] uppercase tracking-[0.3em] text-white/70 mb-6">
                AK Smart TV Collection
              </p>
              <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-white leading-none mb-8">
                Cinema<br />At Home
              </h1>
              <p className="text-white/70 text-lg md:text-xl leading-relaxed mb-10">
                Crisp 4K panels, razor-thin frames, and WebOS built for effortless streaming. A statement piece when on, invisible when off.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  className="bg-black text-white px-10 py-4 text-xs font-bold uppercase tracking-[0.3em] hover:bg-neutral-800 transition-all duration-300 active:scale-95"
                  to="/product/55"
                >
                  View the 55"
                </Link>
                <Link
                  className="border border-white/40 text-white px-10 py-4 text-xs font-bold uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all duration-300"
                  to="/product/43"
                >
                  View the 43"
                </Link>
              </div>
              <div className="mt-12 text-[10px] uppercase tracking-[0.3em] text-white/50">
                Model series 55-WOS-X1
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-neutral-50 dark:bg-neutral-950 w-full py-12 px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 w-full max-w-[1400px] mx-auto">
          <div className="font-headline text-lg font-bold text-black dark:text-white">AK SMART TV</div>
          <div className="text-center md:text-right">
            <div className="font-body text-sm text-neutral-600 dark:text-neutral-400 mb-2">
              Visit our store at: Cheyyar, Tamil Nadu
            </div>
            <div className="font-body text-[10px] uppercase tracking-widest text-neutral-400 dark:text-neutral-600">
              © 2024 AK SMART TV. ALL RIGHTS RESERVED.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;










