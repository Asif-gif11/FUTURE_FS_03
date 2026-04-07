import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className="bg-surface text-on-background antialiased">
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
          <a
            className="text-gray-500 dark:text-gray-400 font-medium hover:text-black dark:hover:text-white transition-colors duration-300 font-label text-sm label-tracking"
            href="/"
          >
            Collections
          </a>
        </div>
        <div className="flex items-center gap-6">
          <Link className="text-black dark:text-white" to="/cart"><span className="material-symbols-outlined" data-icon="shopping_bag">shopping_bag</span></Link>
          <button className="md:hidden text-black dark:text-white">
            <span className="material-symbols-outlined" data-icon="menu">
              menu
            </span>
          </button>
        </div>
      </nav>

      <main>
        {/* Section 1: Hero */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
          <div className="absolute inset-0 opacity-80">
            <img
              alt="55 inch WebOS TV"
              className="w-full h-full object-cover grayscale"
              data-alt="cinematic close-up of a sleek minimalist 55 inch television screen in a dark gallery setting with sharp highlights on metallic edges"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAu7jctJQkHWe85Ld9m3NRzGg2fvQu1Og3P5fIgu-oAEL7GnXll-x1rfH_-H_hEIofHew4rY_BRkRg4rB1Emms7pEnZgVobrzImUgm26O1g0QyzKZ3J6UmFJ3TltcmtfaONWD-KJXpAHSuoGO_s2dGO6UjknbEHoE5B0YnfyBboniByYuPCubknudVtsHjR1WMo9Mq6EVVBDGOEXy6eMDX3HRPsYNoEW5jdlJq6dct6VKt-hL7lGj9aTiskoAF-EkluOdFxzFpemEY"
            />
          </div>
          <div className="relative z-10 text-center px-6">
            <h1 className="noto-serif text-6xl md:text-9xl font-bold text-white mb-12 tracking-tight">
              THE NEW STANDARD
            </h1>
            <div className="flex flex-col items-center gap-8">
              <button className="bg-black text-white px-16 py-5 text-sm font-bold uppercase tracking-[0.2em] hover:bg-neutral-800 transition-all duration-300 active:scale-95">
                Buy
              </button>
            </div>
          </div>
          <div className="absolute bottom-12 left-12">
            <p className="text-white/40 text-xs font-label label-tracking uppercase tracking-widest">
              Model series 55-WOS-X1
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default HomePage;





