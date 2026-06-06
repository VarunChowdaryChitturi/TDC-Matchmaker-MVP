import { Link } from "react-router-dom";

function Layout({ children }) {
  return (
    <div className="min-h-screen flex bg-slate-100">
      
      <aside className="w-64 bg-slate-900 text-white p-6 shadow-lg">
        
        <h1 className="text-2xl font-bold mb-10">
          💘 TDC Matchmaker
        </h1>

        <nav className="space-y-4">

          <Link
            to="/dashboard"
            className="block p-2 rounded-lg hover:bg-slate-800 hover:text-pink-400 transition"
          >
            Dashboard
          </Link>

          <Link
            to="/dashboard"
            className="block p-2 rounded-lg hover:bg-slate-800 hover:text-pink-400 transition"
          >
            Customers
          </Link>

          <Link
            to="/dashboard"
            className="block p-2 rounded-lg hover:bg-slate-800 hover:text-pink-400 transition"
          >
            Matches
          </Link>

        </nav>

      </aside>

      <main className="flex-1 p-6">
        {children}
      </main>

    </div>
  );
}

export default Layout;