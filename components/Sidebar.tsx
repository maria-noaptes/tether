"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    {
      name: "PRELUARE",
      path: "/preluare",
      icon: "➕",
      description: "The Intake",
      highlight: true,
    },
    {
      name: "ARHIVA",
      path: "/arhiva",
      icon: "📁",
      description: "The Archive",
    },
    {
      name: "CALENDAR",
      path: "/calendar",
      icon: "📅",
      description: "The Schedule",
    },
    {
      name: "CONVERSAȚII",
      path: "/conversatii",
      icon: "💬",
      description: "The Debates",
    },
  ];

  return (
    <aside className="w-72 bg-slate-900 text-white flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-slate-700">
        <Link href="/" className="block">
          <h1 className="text-3xl font-bold text-emerald-400">Tether</h1>
          <p className="text-xs text-slate-400 mt-1">Ancora Digitală</p>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`
                flex items-center gap-4 p-4 rounded-lg transition-all
                ${
                  isActive
                    ? "bg-emerald-500 text-white shadow-lg"
                    : item.highlight
                      ? "bg-emerald-600 hover:bg-emerald-500 text-white"
                      : "hover:bg-slate-800"
                }
              `}
            >
              <span className="text-2xl">{item.icon}</span>
              <div>
                <div className="font-semibold text-sm">{item.name}</div>
                <div className="text-xs opacity-75">{item.description}</div>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Footer with slogans */}
      <div className="p-6 border-t border-slate-700 space-y-3">
        <div className="text-xs text-slate-400">
          <p className="font-semibold text-emerald-400 mb-1">Misiunea:</p>
          <p>Digitize, catalog, analyze and debate.</p>
        </div>
        <div className="text-xs text-slate-400">
          <p className="font-semibold text-emerald-400 mb-1">Slogan:</p>
          <p>Smart archives. Simple workflows.</p>
        </div>
      </div>
    </aside>
  );
}
