export default function Footer() {
  return (
    <>
      <footer className="bg-panel text-boneDim px-8 py-16 border-t border-line">
        <div className="max-w-[1240px] mx-auto grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-12 mb-12">
          <div>
            <div className="font-display text-[1.5rem] text-bone mb-3">SlideWrld</div>
            <p className="text-sm text-stone leading-relaxed max-w-[280px] mb-5">
              Premium slides for men who do not slow down. Designed in Nigeria, built to outlast the season.
            </p>
            <div className="flex gap-3">
              <a href="#" aria-label="TikTok" className="w-9 h-9 border border-lineLight flex items-center justify-center text-boneDim hover:border-heat hover:text-heat transition-colors text-xs">
                TT
              </a>
              <a href="#" aria-label="Instagram" className="w-9 h-9 border border-lineLight flex items-center justify-center text-boneDim hover:border-heat hover:text-heat transition-colors text-xs">
                IG
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-display text-bone mb-4 text-base tracking-wide">Shop</h4>
            <a href="/shop" className="text-sm text-stone hover:text-heat block mb-2">Classic</a>
            <a href="/shop" className="text-sm text-stone hover:text-heat block mb-2">Strapped</a>
            <a href="/shop" className="text-sm text-stone hover:text-heat block mb-2">Woven</a>
            <a href="/shop" className="text-sm text-stone hover:text-heat block mb-2">Limited Run</a>
          </div>
          <div>
            <h4 className="font-display text-bone mb-4 text-base tracking-wide">Help</h4>
            <a href="#" className="text-sm text-stone hover:text-heat block mb-2">Delivery Info</a>
            <a href="#" className="text-sm text-stone hover:text-heat block mb-2">Returns Policy</a>
            <a href="#" className="text-sm text-stone hover:text-heat block mb-2">Size Guide</a>
            <a href="#" className="text-sm text-stone hover:text-heat block mb-2">WhatsApp Us</a>
          </div>
          <div>
            <h4 className="font-display text-bone mb-4 text-base tracking-wide">Follow Us</h4>
            <a href="#" className="text-sm text-stone hover:text-heat block mb-2">TikTok @slide_wrld</a>
            <a href="#" className="text-sm text-stone hover:text-heat block mb-2">Instagram @slide_wrld</a>
          </div>
        </div>
        <div className="border-t border-line pt-6 text-center text-sm text-stone font-mono max-w-[1240px] mx-auto">
          {new Date().getFullYear()} SlideWrld. All rights reserved.
          <br />
          <a href="/admin" className="text-stone hover:text-heat underline">Admin Login</a>
        </div>
      </footer>

      <a
        href="https://wa.me/2340000000000"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-[1000] flex items-center gap-2 bg-panel border border-heat text-bone px-4 py-3 text-sm font-semibold hover:bg-heat hover:text-ink transition-colors"
      >
        Chat with us
      </a>
    </>
  );
}
