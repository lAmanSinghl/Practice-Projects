import React from "react";

const page = () => {
  return (
    <div className="min-h-screen bg-black text-white px-6 py-16">

      {/* Hero Section */}
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          About Shortify
        </h1>

        <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Shortify turns long, messy URLs into clean, shareable links.
          Create short links instantly with speed and simplicity.
          Perfect for sharing, tracking, and keeping things neat.
        </p>
      </div>

      {/* Features */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 mb-16">

        <div className="bg-zinc-900 p-8 rounded-2xl hover:bg-zinc-800 transition">
          <h3 className="text-xl font-semibold mb-3">⚡ Instant Shortening</h3>
          <p className="text-gray-400">
            Generate clean short links in seconds with lightning-fast performance.
          </p>
        </div>

        <div className="bg-zinc-900 p-8 rounded-2xl hover:bg-zinc-800 transition">
          <h3 className="text-xl font-semibold mb-3">🔗 Easy Sharing</h3>
          <p className="text-gray-400">
            Share compact URLs anywhere without clutter or confusion.
          </p>
        </div>

        <div className="bg-zinc-900 p-8 rounded-2xl hover:bg-zinc-800 transition">
          <h3 className="text-xl font-semibold mb-3">📊 Smart Tracking</h3>
          <p className="text-gray-400">
            Monitor link usage and keep your workflow organized.
          </p>
        </div>

      </div>

      {/* CTA */}
      <div className="text-center">
        <h2 className="text-2xl font-semibold mb-6">
          Ready to shorten smarter?
        </h2>

        <div className="flex justify-center gap-4 flex-wrap">
          <a
            href="/shorten"
            className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-full font-medium transition"
          >
            Try Now
          </a>

          <a
            href="https://github.com"
            target="_blank"
            className="border border-zinc-700 hover:bg-zinc-800 px-6 py-3 rounded-full font-medium transition"
          >
            Github
          </a>
        </div>
      </div>

    </div>
  );
};

export default page;