"use client"; 
export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen">
      <section className="px-6 py-24 md:py-32 border-b border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-6">
            Digital Product
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight max-w-5xl mx-auto">
            The Faceless Playbook
          </h1>

          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mt-6">
            A step-by-step system for building a profitable online brand without
            showing your face, guessing your way through content, or wasting
            months on random advice.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <button className="bg-white text-black px-8 py-4 rounded-2xl font-semibold hover:opacity-80 transition">
              Get Instant Access
            </button>
            <button className="border border-white/20 px-8 py-4 rounded-2xl font-semibold hover:bg-white hover:text-black transition">
              See What&apos;s Inside
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 text-left">
            <div className="border border-white/10 rounded-2xl p-6 bg-white/5">
              <p className="text-2xl font-bold mb-2">Beginner Friendly</p>
              <p className="text-gray-400">
                Built for people starting from zero, not fake experts pretending
                you already know the game.
              </p>
            </div>

            <div className="border border-white/10 rounded-2xl p-6 bg-white/5">
              <p className="text-2xl font-bold mb-2">Anonymous Model</p>
              <p className="text-gray-400">
                Learn how to build content and offers without attaching your
                face to the brand.
              </p>
            </div>

            <div className="border border-white/10 rounded-2xl p-6 bg-white/5">
              <p className="text-2xl font-bold mb-2">Action Focused</p>
              <p className="text-gray-400">
                No motivational filler. Just the structure, steps, and
                execution plan.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4">
              What&apos;s Inside
            </p>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Everything you need to stop guessing
            </h2>
            <p className="text-gray-400 text-lg">
              This playbook is built to help you move from confusion to
              execution fast.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="border border-white/10 rounded-2xl p-8 bg-white/5">
              <h3 className="text-2xl font-semibold mb-3">Niche Clarity</h3>
              <p className="text-gray-400">
                Figure out what kind of faceless brand to build so you stop
                wasting time copying random pages.
              </p>
            </div>

            <div className="border border-white/10 rounded-2xl p-8 bg-white/5">
              <h3 className="text-2xl font-semibold mb-3">Content System</h3>
              <p className="text-gray-400">
                Learn how to generate content ideas, structure posts, and stay
                consistent without burnout.
              </p>
            </div>

            <div className="border border-white/10 rounded-2xl p-8 bg-white/5">
              <h3 className="text-2xl font-semibold mb-3">Offer Creation</h3>
              <p className="text-gray-400">
                Turn attention into revenue with a simple digital offer people
                actually want.
              </p>
            </div>

            <div className="border border-white/10 rounded-2xl p-8 bg-white/5">
              <h3 className="text-2xl font-semibold mb-3">Growth Framework</h3>
              <p className="text-gray-400">
                Focus on the actions that grow reach, trust, and sales instead
                of vanity metrics.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4">
              Testimonials
            </p>
            <h2 className="text-4xl md:text-5xl font-bold">
              Built for action takers
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="border border-white/10 rounded-2xl p-8 bg-white/5">
              <p className="text-gray-300 mb-4">
                “This made the whole faceless model finally make sense. I
                stopped overthinking and started posting.”
              </p>
              <p className="text-white font-semibold">— Early Buyer</p>
            </div>

            <div className="border border-white/10 rounded-2xl p-8 bg-white/5">
              <p className="text-gray-300 mb-4">
                “Straight to the point. No fluff. I got more clarity from this
                than hours of random videos.”
              </p>
              <p className="text-white font-semibold">— Digital Creator</p>
            </div>

            <div className="border border-white/10 rounded-2xl p-8 bg-white/5">
              <p className="text-gray-300 mb-4">
                “If you want a clean starting point without showing your face,
                this is it.”
              </p>
              <p className="text-white font-semibold">— Anonymous Brand Owner</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 border-b border-white/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4 text-center">
            FAQ
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
            Questions people will ask before buying
          </h2>

          <div className="space-y-6">
            <div className="border border-white/10 rounded-2xl p-6 bg-white/5">
              <h3 className="text-xl font-semibold mb-2">
                Is this beginner friendly?
              </h3>
              <p className="text-gray-400">
                Yes. It is built for beginners who need structure and clarity,
                not advanced operators.
              </p>
            </div>

            <div className="border border-white/10 rounded-2xl p-6 bg-white/5">
              <h3 className="text-xl font-semibold mb-2">
                Do I need to show my face?
              </h3>
              <p className="text-gray-400">
                No. The whole point is building a brand and offer without making
                yourself the front-facing product.
              </p>
            </div>

            <div className="border border-white/10 rounded-2xl p-6 bg-white/5">
              <h3 className="text-xl font-semibold mb-2">
                Is this a physical product?
              </h3>
              <p className="text-gray-400">
                No. This is a digital product delivered online after purchase.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="max-w-4xl mx-auto text-center border border-white/10 rounded-3xl p-10 md:p-16 bg-white/5">
          <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4">
            Final CTA
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Stop scrolling. Start building.
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
            Get the system, execute the plan, and build your faceless brand the
            smart way.
          </p>
          <button
  onClick={async () => {
    const res = await fetch("/api/checkout", {
      method: "POST",
    });

    const data = await res.json();
    window.location.href = data.url;
  }}
  className="bg-white text-black px-8 py-4 rounded-2xl font-semibold hover:opacity-80 transition"
>
  Buy The Faceless Playbook
</button>
        </div>
      </section>
    </main>
  );
}