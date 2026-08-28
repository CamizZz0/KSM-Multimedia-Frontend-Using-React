import { Link } from "react-router-dom";

function Navigation() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100">
      <div className="rounded-2xl bg-white p-10 text-center shadow-xl">
        <h1 className="text-3xl font-bold text-slate-900">
          My Profile
        </h1>

        <p className="mt-2 text-slate-600">
          Pilih halaman yang ingin dilihat
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
  <Link
    to="/home"
    className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
  >
    Home
  </Link>

  <Link
    to="/hobby"
    className="rounded-lg bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-700"
  >
    Hobby
  </Link>

  <Link
    to="/dream"
    className="rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
  >
    Dream
  </Link>
</div>
      </div>
    </div>
  );
}

export default Navigation;