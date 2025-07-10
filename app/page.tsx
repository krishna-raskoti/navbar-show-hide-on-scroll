export default function Home() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center">
      <section className="min-h-screen w-full flex flex-col items-center justify-center bg-gray-500">
        <h2 className="text-7xl font-semibold">SECTION 1</h2>
      </section>

      <section className="min-h-screen w-full flex flex-col items-center justify-center bg-slate-700">
        <h2 className="text-7xl font-semibold">SECTION 2</h2>
      </section>

      <section className="min-h-screen w-full flex flex-col items-center justify-center bg-black">
        <h2 className="text-7xl font-semibold">SECTION 3</h2>
      </section>
    </div>
  );
}
