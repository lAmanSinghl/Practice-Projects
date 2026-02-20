import React from "react";
import Link from "next/link";

const page = () => {
  return (
    <div className="min-h-screen bg-black text-white px-6 py-16">

      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-14">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Contact Shortify
        </h1>

        <p className="text-gray-400 leading-relaxed">
          Need help or have questions? Reach out to us anytime.
          We’re always happy to assist.
        </p>
      </div>

      {/* Contact Cards */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 mb-16">

        {/* Phone */}
        <div className="bg-zinc-900 rounded-2xl p-8 hover:bg-zinc-800 transition">
          <h3 className="text-xl font-semibold mb-4">📞 Phone Support</h3>

          <div className="space-y-2 text-gray-400">
            <p>+91 (555) 284-7391</p>
            <p>+91 (555) 903-1124</p>
            <p>+91 (555) 667-4520</p>
          </div>
        </div>

        {/* Email */}
        <div className="bg-zinc-900 rounded-2xl p-8 hover:bg-zinc-800 transition">
          <h3 className="text-xl font-semibold mb-4">✉ Email Support</h3>

          <div className="space-y-2 text-gray-400">
            <p>support@shortify.app</p>
            <p>help@shortify.app</p>
            <p>team@shortify.app</p>
          </div>
        </div>

      </div>

      {/* CTA */}
      <div className="text-center">
        <p className="text-gray-400 mb-4">
          Ready to shorten your links?
        </p>

        <Link
          href="/shorten"
          className="inline-block border border-zinc-700 hover:bg-zinc-800 px-6 py-3 rounded-full transition"
        >
          Try Shortify
        </Link>
      </div>

    </div>
  );
};

export default page;