import { LayoutGrid , ArrowLeftRight, LogOut } from "lucide-react";
import { useDispatch } from "react-redux";
import { logoutUser } from "../redux/slices/authSlice.js";
import { Link, useLocation, useNavigate, Outlet } from "react-router-dom";


export function Layout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const pathname = location.pathname;

  const navigationItems = [
    { name: "Dashboard", icon: <LayoutGrid  size={17} strokeWidth={1.5} />, path:'/dashboard' },
    { name: "Transactions", icon: <ArrowLeftRight size={17} strokeWidth={1.5} />, path:'/transactions' },
  ]

  const handleLogout = async (e) => {
    e.preventDefault();
    try {
      await dispatch(logoutUser()).unwrap();
      // If we reach here, logout was successful
      navigate("/login");
    } catch (error) {
      console.log("Logout failed:", error);
    }
  }
  
  return (
    <div className="min-h-screen w-full flex flex-col py-4 px-2 bg-radial from-slate-950 to-slate-900 antialiased">
      <header className="flex flex-row pb-3 border-b-1 border-gray-300/20">
        {/* Logo */}
        <div className="flex h-10 items-center gap-2 px-4 py-3">
          <div className="h-9 w-9 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-600 text-white text-2xl grid place-items-center font-bold shadow-sm">
            T
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">Track</span>io
          </h1>
        </div>
        {/* Navigation */}
        <nav className="flex flex-row h-8 m-2 ml-20 gap-3 text-gray-200/95 antialiased">
          {navigationItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`group backdrop-blur-md flex items-center gap-2 px-3 py-3 rounded-md transition-all duration-150 ${
                  isActive ? "bg-slate-300 text-black/80" : "bg-slate-200/[15%] text-white/80 hover:bg-slate-200/[25%] hover:text-white/80"
                }`}
              >
                <span className="flex-shrin">
                  {item.icon}
                </span>
                <span className="text-sm font-small tracking-wide">
                  <p>
                  {item.name}
                  </p>
                </span>
              </Link>
            )

          })}
        </nav>
        {/* Logout */}
        <div className="ml-auto flex items-center pr-2">
          <button
            onClick={handleLogout}
            className="group flex items-center gap-2 px-3 py-2 rounded-md bg-red-500/10 text-red-300 hover:text-red-300 transition"
            aria-label="Logout"
          >
            <LogOut size={16} strokeWidth={1.5} />
            <span className="text-sm">Logout</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col py-6 overflow-y-auto">          
        <Outlet />
      </main>
    </div>
  );
}


export default Layout;
