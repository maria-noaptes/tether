"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PlusIcon, FolderIcon as FolderIconSVG, CalendarIcon as CalendarIconSVG, ChatBubbleIcon, ChartBarIcon } from "@/components/Icons";

const FolderIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
  </svg>
);

const CalendarIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const ChatIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
  </svg>
);

const ChartIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    {
      name: "PRELUARE",
      path: "/preluare",
      icon: PlusIcon,
      description: "The Intake",
      highlight: true,
    },
    {
      name: "ARHIVA",
      path: "/arhiva",
      icon: FolderIconSVG,
      description: "The Archive",
    },
    {
      name: "CALENDAR",
      path: "/calendar",
      icon: CalendarIconSVG,
      description: "The Schedule",
    },
    {
      name: "CONVERSAȚII",
      path: "/conversatii",
      icon: ChatBubbleIcon,
      description: "The Debates",
    },
    {
      name: "INSIGHTS",
      path: "/insights",
      icon: ChartBarIcon,
      description: "Analytics & Trends",
    },
  ];

  return (
    <aside className="w-72 bg-white text-gray-900 flex flex-col border-r border-gray-200">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <Link href="/" className="block">
          <h1 className="text-3xl font-bold text-gray-900">Tether</h1>
          <p className="text-xs text-gray-500 mt-1">Ancora Digitală</p>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.path;
          const IconComponent = item.icon;
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`
                flex items-center gap-4 px-4 py-3 rounded-lg transition-all
                ${
                  isActive
                    ? "bg-emerald-50 text-emerald-700 border-l-4 border-emerald-600 pl-3"
                    : "text-gray-600 hover:bg-gray-50 hover:text-emerald-600"
                }
              `}
            >
              <IconComponent />
              <div>
                <div className={`font-medium text-sm ${isActive ? "text-emerald-700" : "text-gray-700"}`}>{item.name}</div>
                <div className="text-xs text-gray-400">{item.description}</div>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Footer with slogans */}
      <div className="p-6 border-t border-gray-200 space-y-3">
        <div className="text-xs text-gray-600">
          <p className="font-semibold text-gray-900 mb-1">Misiunea:</p>
          <p>Digitize, catalog, analyze and debate.</p>
        </div>
        <div className="text-xs text-gray-600">
          <p className="font-semibold text-gray-900 mb-1">Slogan:</p>
          <p>Smart archives. Simple workflows.</p>
        </div>
      </div>
    </aside>
  );
}
