
export default function Home() {
  const features = [
    ["📱", "WhatsApp Pairing", "Connect your WhatsApp account."],
    ["🤖", "AI Assistant", "Smart automated responses."],
    ["🛡️", "Group Protection", "Protect and manage groups."],
    ["⚡", "Bot Commands", "Powerful automation commands."],
    ["📊", "Dashboard", "Manage your bot easily."],
    ["🔒", "Security", "Keep your sessions protected."]
  ];

  return (
    <main className="min-h-screen bg-[#07111f] text-white">
      <nav className="flex items-center justify-between border-b border-white/10 px-6 py-5">
        <h1 className="text-2xl font-black text-green-400">
          OSBERT BOT
        </h1>
        <a href="#start" className="rounded-lg bg-green-500 px-5 py-3 font-bold text-black">
          Get Started
        </a>
      </nav>

      <section className="px-5 py-24 text-center">
        <div className="mb-6 text-6xl">🤖</div>
        <p className="mb-5 font-bold tracking-widest text-green-400">
          WHATSAPP AUTOMATION
        </p>
        <h2 className="text-5xl font-black md:text-7xl">
          Welcome to
          <span className="block text-green-400">OSBERT BOT</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-400">
          Automate your WhatsApp experience with
          intelligent AI, powerful commands and
          advanced group management.
        </p>
        <a href="#features" className="mt-9 inline-block rounded-xl bg-green-500 px-9 py-4 font-bold text-black">
          Explore Features →
        </a>
      </section>

      <section id="features" className="mx-auto max-w-5xl px-5 py-12">
        <h2 className="mb-10 text-center text-3xl font-bold">
          Powerful Features
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([icon, title, description]) => (
            <div key={title} className="rounded-2xl border border-white/10 bg-[#101e30] p-7">
              <div className="text-4xl">{icon}</div>
              <h3 className="mt-4 text-xl font-bold">{title}</h3>
              <p className="mt-3 text-gray-400">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="start" className="py-20 text-center">
        <h2 className="text-3xl font-bold">Ready to get started?</h2>
        <p className="mt-4 text-gray-400">
          Your WhatsApp automation journey starts here.
        </p>
        <p className="mt-7 inline-block rounded-xl border border-green-500/40 px-6 py-4 text-green-400">
          WhatsApp deployment coming soon
        </p>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-gray-500">
        © 2026 OSBERT BOT. All rights reserved.
      </footer>
    </main>
  );
}
