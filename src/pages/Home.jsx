function Home() {
  return (
    <div className="flex min-h-[calc(100vh-72px)] items-center justify-center bg-slate-100 px-6 py-10">
      <div className="w-full max-w-xl rounded-2xl bg-white p-10 text-center shadow-xl">
        <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-blue-600 text-3xl font-bold text-white shadow-md">
          NN
        </div>

        <h1 className="text-3xl font-bold text-slate-900">
          Novry Nanda Kurniaputra
        </h1>

        <p className="mt-2 text-lg font-medium text-blue-600">
          D3 Sistem Informasi
        </p>

        <p className="mt-4 text-slate-600">
          Saya adalah mahasiswa D3 Sistem Informasi yang memiliki minat dalam
          pengembangan web, desain UI/UX, dan teknologi informasi. Saya senang
          mempelajari hal baru dan terus meningkatkan keterampilan di bidang
          tersebut.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
            Web Development
          </span>

          <span className="rounded-full bg-purple-100 px-4 py-2 text-sm font-medium text-purple-700">
            UI/UX Design
          </span>

          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-700">
            Sistem Informasi
          </span>
        </div>
      </div>
    </div>
  );
}

export default Home;