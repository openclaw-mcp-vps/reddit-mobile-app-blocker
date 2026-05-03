export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-2xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Manifest V3 Extension
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Browse Reddit Without the{" "}
          <span className="text-[#58a6ff]">App Nag</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Instantly removes Reddit&apos;s mobile app install banners, overlays, and redirects.
          Read threads, scroll feeds, and open links — no interruptions.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get Access — $3/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. Works on Chrome, Edge, and Brave.</p>
      </section>

      {/* Features strip */}
      <section className="max-w-2xl mx-auto px-6 pb-16 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
        {[
          ["🚫", "Blocks app banners", "Removes sticky install prompts on every Reddit page"],
          ["🔒", "Privacy first", "No data collection, no tracking, runs 100% locally"],
          ["⚡", "Instant setup", "Install the extension, subscribe, and you&apos;re done"]
        ].map(([icon, title, desc]) => (
          <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">{icon}</div>
            <div className="font-semibold text-white mb-1">{title}</div>
            <div className="text-sm text-[#8b949e]">{desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <div className="text-sm font-semibold text-[#58a6ff] uppercase tracking-widest mb-3">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$3</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Remove all app install overlays",
              "Force desktop/mobile web view",
              "Popup settings panel",
              "Automatic updates via dashboard",
              "Priority support"
            ].map(item => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-center"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            [
              "Which browsers are supported?",
              "The extension works on Chrome, Edge, and Brave — any Chromium-based browser that supports Manifest V3."
            ],
            [
              "How does the subscription work?",
              "After subscribing via Lemon Squeezy, you receive a license key. Enter it in the extension popup to unlock all features."
            ],
            [
              "Does it work on Reddit's new design?",
              "Yes. The extension targets both old.reddit.com and the new Reddit design, removing banners and app-redirect overlays on both."
            ]
          ].map(([q, a]) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-sm text-[#8b949e]">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} Reddit App Blocker. Not affiliated with Reddit, Inc.
      </footer>
    </main>
  )
}
