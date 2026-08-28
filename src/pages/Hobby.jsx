function Hobby() {
  return (
    <div className="mx-auto mt-8 grid max-w-4xl gap-6 md:grid-cols-3">
  <div className="rounded-xl bg-white p-6 text-center shadow-md transition hover:-translate-y-1 hover:shadow-lg">
    <h2 className="text-xl font-bold text-blue-600">Coding</h2>
    <p className="mt-2 text-slate-600">
      Saya senang membuat website dan mempelajari teknologi baru.
    </p>
  </div>

  <div className="rounded-xl bg-white p-6 text-center shadow-md transition hover:-translate-y-1 hover:shadow-lg">
    <h2 className="text-xl font-bold text-purple-600">UI/UX Design</h2>
    <p className="mt-2 text-slate-600">
      Saya suka membuat desain antarmuka yang menarik dan mudah digunakan.
    </p>
  </div>

  <div className="rounded-xl bg-white p-6 text-center shadow-md transition hover:-translate-y-1 hover:shadow-lg">
    <h2 className="text-xl font-bold text-green-600">Belajar Teknologi</h2>
    <p className="mt-2 text-slate-600">
      Saya senang mempelajari berbagai perkembangan teknologi informasi.
    </p>
  </div>
</div>
  );
}

export default Hobby;