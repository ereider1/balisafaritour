export default function Footer() {
  return (
    <footer className="bg-[#1d211e] py-14 text-white">
      <div className="container-max container-padding">
        <div className="grid gap-10 md:grid-cols-[1.2fr_.8fr_.8fr]">
          <div className="max-w-sm">
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold uppercase">Bali Safari Tour</h3>
            <p className="mt-3 text-base font-semibold leading-6 text-white/45">Your Day! Your Tour!</p>
            <p className="mt-3 text-base leading-7 text-white/45">Private classic Volkswagen adventures, guided by locals and made one day at a time.</p>
          </div>
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[.2em] text-white/50">Explore</h4>
            <nav className="mt-4 grid gap-2 text-sm text-white/70">
              <a href="/tours">Tours</a>
              <a href="/guest-photos">Guest Photos</a>
              <a href="/#reviews">Guest Reviews</a>
              <a href="/leave-a-review">Leave a review</a>
            </nav>
          </div>
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[.2em] text-white/50">Explore Bali</h4>
            <nav className="mt-4 grid gap-2 text-sm text-white/70">
              <a href="/map">Map</a>
              <a href="/bali-guide">Bali guide</a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
