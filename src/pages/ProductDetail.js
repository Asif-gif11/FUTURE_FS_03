import { Link } from 'react-router-dom';

const PRODUCT_55_ULTRA = {
  id: '55-ultra',
  name: '55" FULL HD TV',
  series: 'Masterpiece Series',
  price: 28000,
  image:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC0PZkOLQad60sdWWIg927ggVcUpjtuN62gj_jsnNngWXFH2UDHuBCaQegl3YCBlbSdGrPX-DRqk2gZBVHtp1ra21BVt_9ZY3H7mHZb_-dR91admZLut1h5XvzLKDX1vsXi2WiTCRnnvHDQDXSZIfi6SQ3ygpScuVJSjsqWSfE0OsWlVEt5pP-p9gwt_fD8BjySIyF9IzjdnOtpQoOrEzMhvR5Jn-fTADZ4_T85DMFsOZ2xtqoiJm6ENQRRfAla-NxmkbZjlyj5Es0'
};

const PRODUCT_55_WEBOS = {
  id: '55-webos',
  name: '55" WEBOS TV',
  series: 'Masterpiece Series',
  price: 30000,
  image:
    'https://images.pexels.com/photos/8089086/pexels-photo-8089086.jpeg?cs=srgb&dl=pexels-max-vakhtbovych-8089086.jpg&fm=jpg'
};

function ProductDetail() {
  return (
    <div className="relative overflow-hidden font-body selection:bg-fuchsia-500 selection:text-white bg-gradient-to-br from-amber-50 via-rose-50 to-sky-50 text-slate-900 min-h-screen gradient-animated-bg">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-white/75 backdrop-blur-xl border-b border-white/60 shadow-[0_10px_30px_rgba(15,23,42,0.08)]">
        <div className="flex justify-between items-center w-full px-8 py-4 max-w-full mx-auto">
          <Link
            className="font-headline text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-600 via-rose-500 to-amber-500"
            to="/"
          >
            AK SMART TV
          </Link>
          <div className="hidden md:flex items-center space-x-12">
            <Link className="font-headline uppercase tracking-[0.05rem] text-sm text-slate-500 hover:text-fuchsia-600 transition-colors" to="/product/32">32"</Link>
            <Link className="font-headline uppercase tracking-[0.05rem] text-sm text-slate-500 hover:text-fuchsia-600 transition-colors" to="/product/43">43"</Link>
            <Link
              className="font-headline uppercase tracking-[0.05rem] text-sm text-slate-900 font-bold border-b-2 border-fuchsia-500 pb-1"
              to="/product/55"
            >
              55"
            </Link>
          </div>
          <div className="flex items-center space-x-6">
          </div>
        </div>
        <div className="flex md:hidden items-center gap-3 px-6 pb-4 overflow-x-auto">
          <Link
            className="font-headline text-[10px] uppercase tracking-[0.2em] px-4 py-2 rounded-full border border-fuchsia-200 text-slate-600 hover:text-fuchsia-600 transition-colors whitespace-nowrap"
            to="/product/32"
          >
            32"
          </Link>
          <Link
            className="font-headline text-[10px] uppercase tracking-[0.2em] px-4 py-2 rounded-full border border-fuchsia-200 text-slate-600 hover:text-fuchsia-600 transition-colors whitespace-nowrap"
            to="/product/43"
          >
            43"
          </Link>
          <Link
            className="font-headline text-[10px] uppercase tracking-[0.2em] px-4 py-2 rounded-full border border-fuchsia-500 bg-fuchsia-500 text-white whitespace-nowrap"
            to="/product/55"
          >
            55"
          </Link>
        </div>
        <div className="bg-white/70 h-[1px] w-full"></div>
      </nav>

      <main className="relative pt-32 pb-24">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-32 -right-40 h-[520px] w-[520px] rounded-full bg-fuchsia-400/30 blur-3xl"></div>
          <div className="absolute top-40 -left-40 h-[520px] w-[520px] rounded-full bg-sky-400/30 blur-3xl"></div>
          <div className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-amber-300/30 blur-3xl"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.6),transparent_45%)]"></div>
        </div>
        {/* Hero Product Section */}
        <section className="max-w-[1600px] mx-auto px-8 lg:px-16 mb-32">
          <div className="flex flex-col lg:flex-row gap-16 xl:gap-24">
            {/* Product Image (Left) */}
            <div className="flex-1">
              <div className="bg-white/70 ring-2 ring-fuchsia-200/70 shadow-[0_30px_60px_rgba(236,72,153,0.2)] rounded-[32px] aspect-[4/3] relative group overflow-hidden">
                <img
                  alt="55 inch Full HD TV"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  data-alt="Sleek ultra-thin 55 inch full HD television screen displaying a minimalist abstract grayscale art piece, set against a clean white gallery wall with dramatic shadows"
                  src={PRODUCT_55_ULTRA.image}
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-fuchsia-500/20 via-amber-400/20 to-sky-400/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            </div>

            {/* Product Details (Right) */}
            <div className="lg:w-[450px] flex flex-col justify-center">
              <span className="font-label text-[10px] uppercase tracking-widest text-fuchsia-600 mb-4">
                The Masterpiece Series
              </span>
              <h1 className="font-headline text-5xl md:text-7xl font-black tracking-tighter mb-6 leading-none text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-600 via-rose-500 to-amber-500">
                55" FULL HD TV
              </h1>
              <p className="font-body text-slate-600 mb-12 leading-relaxed">
                A bold statement for the modern home. Featuring our proprietary contrast matrix and true-to-life deep blacks, this isn't just a display—it's a portal to pure digital artistry.
              </p>
              <div className="mb-12">
                <span className="font-headline text-4xl font-light tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-fuchsia-700 to-amber-600">
                  ₹28,000
                </span>
                <div className="mt-2 text-[10px] font-label uppercase tracking-widest text-slate-500">
                  Including Tax
                </div>
              </div>
              <div className="w-full bg-gray-100 text-gray-600 py-6 font-label uppercase tracking-widest text-sm text-center rounded-lg">
                Visit our store in Cheyyar, Tamil Nadu to purchase
              </div>
              <div className="mt-8 flex items-center gap-4 text-xs font-label text-slate-600 uppercase tracking-wider">
                <span className="material-symbols-outlined text-sm text-emerald-500" data-icon="verified">
                  verified
                </span>
                <span>2-Year Limited Warranty</span>
              </div>
            </div>
          </div>
        </section>

        {/* WebOS Variant Section */}
        <section className="max-w-[1600px] mx-auto px-8 lg:px-16 mb-32">
          <div className="flex flex-col lg:flex-row gap-16 xl:gap-24">
            {/* Product Image (Left) */}
            <div className="flex-1">
              <div className="bg-white/70 ring-2 ring-sky-200/70 shadow-[0_30px_60px_rgba(56,189,248,0.2)] rounded-[32px] aspect-[4/3] relative group overflow-hidden">
                <img
                  alt="55 inch WebOS TV"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  data-alt="High-end 55 inch smart television with ultra-thin bezels in a monochrome studio, soft directional light"
                  src={PRODUCT_55_WEBOS.image}
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-fuchsia-500/20 via-amber-400/20 to-sky-400/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            </div>

            {/* Product Details (Right) */}
            <div className="lg:w-[450px] flex flex-col justify-center">
              <span className="font-label text-[10px] uppercase tracking-widest text-fuchsia-600 mb-4">
                The Masterpiece Series
              </span>
              <h2 className="font-headline text-5xl md:text-7xl font-black tracking-tighter mb-6 leading-none text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-600 via-rose-500 to-amber-500">
                55" WEBOS TV
              </h2>
              <p className="font-body text-slate-600 mb-12 leading-relaxed">
                Our most connected display. WebOS delivers 4K resolution with best-in-class picture quality, plus fast streaming and smart control. Built for power users: 3 HDMI, 2 USB, 1 VGA port, and 2 GB RAM for smooth performance.
              </p>
              <div className="mb-12">
                <span className="font-headline text-4xl font-light tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-fuchsia-700 to-amber-600">
                  ₹30,000
                </span>
                <div className="mt-2 text-[10px] font-label uppercase tracking-widest text-slate-500">
                  Including Tax
                </div>
              </div>
              <div className="w-full bg-gray-100 text-gray-600 py-6 font-label uppercase tracking-widest text-sm text-center rounded-lg">
                Visit our store in Cheyyar, Tamil Nadu to purchase
              </div>
              <div className="mt-8 flex items-center gap-4 text-xs font-label text-slate-600 uppercase tracking-wider">
                <span className="material-symbols-outlined text-sm text-emerald-500" data-icon="verified">
                  verified
                </span>
                <span>2-Year Limited Warranty</span>
              </div>
              <div className="mt-6 flex flex-wrap gap-3 text-[10px] font-label uppercase tracking-widest text-slate-600">
                <span className="rounded-full bg-white/70 px-3 py-1 ring-1 ring-white/70">4K WebOS</span>
                <span className="rounded-full bg-white/70 px-3 py-1 ring-1 ring-white/70">3 HDMI</span>
                <span className="rounded-full bg-white/70 px-3 py-1 ring-1 ring-white/70">2 USB</span>
                <span className="rounded-full bg-white/70 px-3 py-1 ring-1 ring-white/70">1 VGA</span>
                <span className="rounded-full bg-white/70 px-3 py-1 ring-1 ring-white/70">2 GB RAM</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white/70 w-full py-12 px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 w-full max-w-[1600px] mx-auto">
          <div className="font-headline text-lg font-bold text-slate-900">AK SMART TV</div>
          <div className="text-center md:text-right">
            <div className="font-body text-sm text-slate-600 mb-2">
              Visit our store at: Cheyyar, Tamil Nadu
            </div>
            <div className="font-body text-[10px] uppercase tracking-widest text-slate-500">
              © 2024 AK SMART TV. ALL RIGHTS RESERVED.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default ProductDetail;




