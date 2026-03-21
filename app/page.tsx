export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-[#0a0a0a] text-[#ededed]">
      <h1 className="text-4xl font-bold mb-8">Sushanth Shetty - AI Twin</h1>
      <p className="text-lg text-gray-400 mb-12">Real-Time Voice Interview Agent</p>
      <button className="px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition">
        Start Interview
      </button>
    </main>
  );
}
