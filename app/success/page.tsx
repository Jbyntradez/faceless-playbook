export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="max-w-2xl w-full border border-white/10 rounded-3xl p-10 bg-white/5 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4">
          Payment Successful
        </p>

        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          You’re in.
        </h1>

        <p className="text-gray-400 text-lg mb-8">
          Your purchase was successful. Click below to download your playbook instantly.
        </p>

        <a
          href="/faceless-playbook.pdf"
          download
          className="inline-block bg-white text-black px-8 py-4 rounded-2xl font-semibold hover:opacity-80 transition"
        >
          Download Playbook
        </a>

        <div className="mt-6">
          <a href="/" className="text-gray-400 hover:text-white transition">
            Return to Home
          </a>
        </div>
      </div>
    </main>
  );
}