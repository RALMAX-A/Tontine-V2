import "./App.css";
import { Link, Outlet } from "react-router-dom";
import {
    ClipboardList,
    Clock,
    CreditCard,
    LogOut,
    UsersRound,
    ChartColumn,
} from "lucide-react";
import { navItems } from "./utils/fonction";

function Layout() {
    return (
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(20,184,166,0.12),_transparent_55%)] text-slate-800">
            <nav className="navbar sticky top-0 z-50 border-b border-white/10 bg-gradient-to-r from-teal-900 via-teal-800 to-emerald-700 px-3 py-2 shadow-sm backdrop-blur md:px-6">
                <div className="navbar-start">
                    <div className="dropdown lg:hidden">
                        <div
                            tabIndex={0}
                            role="button"
                            className="btn btn-ghost text-white"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h8m-8 6h16"
                                />
                            </svg>
                        </div>
                        <ul className="menu menu-sm dropdown-content mt-3 w-56 rounded-box border border-slate-200 bg-white p-2 text-slate-700 shadow-xl">
                            {navItems.map(({ label, path, iconName }) => {
                              const iconMap = { ClipboardList, UsersRound, CreditCard, Clock };
                              const Icon = iconMap[iconName] || ClipboardList;
                              return (
                                <li key={label}>
                                    <Link
                                        to={path}
                                        className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-teal-50"
                                    >
                                        <Icon className="h-4 w-4" />
                                        {label}
                                    </Link>
                                </li>
                              );
                            })}
                        </ul>
                    </div>

                    <Link to="/" className="flex items-center gap-3 px-2 py-1 text-white">
                        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-white/15 ring-1 ring-white/20">
                            <UsersRound className="h-5 w-5" />
                        </div>
                        <div className="leading-tight">
                            <p className="text-sm font-semibold tracking-wide">Tontine</p>
                            <p className="text-[11px] text-teal-100">Gestion simple</p>
                        </div>
                    </Link>
                </div>

                <nav className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal gap-1 px-1 text-sm font-medium">
                        {navItems.map(({ label, path, iconName }) => {
                          const iconMap = { ClipboardList, UsersRound, CreditCard, Clock };
                          const Icon = iconMap[iconName] || ClipboardList;
                          return (
                            <li key={label}>
                                <Link
                                    to={path}
                                    className="px-4 py-2 text-white transition hover:bg-white/10"
                                >
                                    <Icon className="h-4 w-4" />
                                    {label}
                                </Link>
                            </li>
                          );
                        })}
                    </ul>
                </nav>

                <div className="navbar-end">
                    <a className="btn btn-warning border-0 px-4 font-semibold text-white shadow-sm hover:bg-red-500">
                        <LogOut className="h-4 w-4" />
                        Deconnexion
                    </a>
                </div>
            </nav>

            <main>
                <Outlet />
            </main>
        </div>
    );
}

export default Layout;
