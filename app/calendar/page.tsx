export default function CalendarPage() {
  return (
    <div className="h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            📅 Calendar Tether
          </h1>
          <p className="text-gray-600">
            The Schedule - Toate termenele și evenimentele ancorate de documente
          </p>
        </div>
      </div>

      <div className="p-8 max-w-7xl mx-auto">
        {/* Calendar Controls */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-semibold">
                ← Anterior
              </button>
              <h2 className="text-2xl font-bold text-gray-900">
                Ianuarie 2026
              </h2>
              <button className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-semibold">
                Următor →
              </button>
            </div>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-semibold">
                Astăzi
              </button>
              <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold flex items-center gap-2">
                <span>🔗</span> Sincronizare Google Calendar
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Calendar */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              {/* Calendar Header */}
              <div className="grid grid-cols-7 bg-gray-100 border-b border-gray-200">
                {["Lun", "Mar", "Mie", "Joi", "Vin", "Sâm", "Dum"].map(
                  (day) => (
                    <div
                      key={day}
                      className="p-3 text-center text-sm font-semibold text-gray-700"
                    >
                      {day}
                    </div>
                  ),
                )}
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7">
                {/* Week 1 */}
                {[29, 30, 31, 1, 2, 3, 4].map((day, idx) => (
                  <div
                    key={`w1-${day}`}
                    className={`min-h-32 border-b border-r border-gray-200 p-2 ${
                      idx < 3
                        ? "bg-gray-50 text-gray-400"
                        : "bg-white hover:bg-gray-50"
                    }`}
                  >
                    <div className="text-sm font-semibold mb-1">{day}</div>
                  </div>
                ))}

                {/* Week 2 */}
                {[5, 6, 7, 8, 9, 10, 11].map((day) => (
                  <div
                    key={`w2-${day}`}
                    className="min-h-32 border-b border-r border-gray-200 p-2 bg-white hover:bg-gray-50"
                  >
                    <div className="text-sm font-semibold mb-1">{day}</div>
                  </div>
                ))}

                {/* Week 3 */}
                {[12, 13, 14, 15, 16, 17, 18].map((day) => (
                  <div
                    key={`w3-${day}`}
                    className="min-h-32 border-b border-r border-gray-200 p-2 bg-white hover:bg-gray-50"
                  >
                    <div className="text-sm font-semibold mb-1">{day}</div>
                    {day === 15 && (
                      <div className="bg-blue-100 border-l-2 border-blue-500 p-1 rounded text-xs mb-1">
                        <p className="font-semibold text-blue-900">10:00</p>
                        <p className="text-blue-800">Inspecție ANAF</p>
                      </div>
                    )}
                  </div>
                ))}

                {/* Week 4 - Current Week */}
                {[19, 20, 21, 22, 23, 24, 25].map((day) => (
                  <div
                    key={`w4-${day}`}
                    className={`min-h-32 border-b border-r border-gray-200 p-2 ${
                      day === 24
                        ? "bg-emerald-50 border-2 border-emerald-500"
                        : "bg-white hover:bg-gray-50"
                    }`}
                  >
                    <div
                      className={`text-sm font-semibold mb-1 ${
                        day === 24 ? "text-emerald-600" : ""
                      }`}
                    >
                      {day} {day === 24 && "📍"}
                    </div>
                    {day === 20 && (
                      <div className="bg-orange-100 border-l-2 border-orange-500 p-1 rounded text-xs mb-1">
                        <p className="font-semibold text-orange-900">
                          Scadență
                        </p>
                        <p className="text-orange-800">Factură Orange</p>
                      </div>
                    )}
                    {day === 25 && (
                      <div className="bg-red-100 border-l-2 border-red-500 p-1 rounded text-xs mb-1">
                        <p className="font-semibold text-red-900">Urgent!</p>
                        <p className="text-red-800">Plată ANAF</p>
                      </div>
                    )}
                  </div>
                ))}

                {/* Week 5 */}
                {[26, 27, 28, 29, 30, 31, 1].map((day, idx) => (
                  <div
                    key={`w5-${day}`}
                    className={`min-h-32 border-b border-r border-gray-200 p-2 ${
                      idx >= 6
                        ? "bg-gray-50 text-gray-400"
                        : "bg-white hover:bg-gray-50"
                    }`}
                  >
                    <div className="text-sm font-semibold mb-1">{day}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Upcoming Events Sidebar */}
          <div className="space-y-6">
            {/* Tethered Events */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span>⚓</span> Evenimente Ancorate
              </h3>

              <div className="space-y-3">
                <div className="p-3 bg-red-50 rounded-lg border-l-4 border-red-500">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-xs text-red-600 font-semibold">
                        MÂINE - 25 Ian
                      </p>
                      <p className="font-bold text-gray-900 text-sm">
                        Scadență Plată ANAF
                      </p>
                    </div>
                    <span className="text-xl">🏛️</span>
                  </div>
                  <p className="text-xs text-gray-600 mb-2">450 RON</p>
                  <button className="text-xs text-red-600 hover:text-red-700 font-semibold">
                    → Vezi Decizie ANAF
                  </button>
                </div>

                <div className="p-3 bg-orange-50 rounded-lg border-l-4 border-orange-400">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-xs text-orange-600 font-semibold">
                        14 Februarie
                      </p>
                      <p className="font-bold text-gray-900 text-sm">
                        Termen Dosar 44/2026
                      </p>
                    </div>
                    <span className="text-xl">⚖️</span>
                  </div>
                  <p className="text-xs text-gray-600 mb-2">
                    Instanța Judecătorească
                  </p>
                  <button className="text-xs text-orange-600 hover:text-orange-700 font-semibold">
                    → Vezi Citația
                  </button>
                </div>

                <div className="p-3 bg-blue-50 rounded-lg border-l-4 border-blue-400">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-xs text-blue-600 font-semibold">
                        15 Martie
                      </p>
                      <p className="font-bold text-gray-900 text-sm">
                        Licitație Publică
                      </p>
                    </div>
                    <span className="text-xl">📋</span>
                  </div>
                  <p className="text-xs text-gray-600 mb-2">
                    Portal Achiziții Publice
                  </p>
                  <button className="text-xs text-blue-600 hover:text-blue-700 font-semibold">
                    → Vezi Invitația
                  </button>
                </div>

                <div className="p-3 bg-purple-50 rounded-lg border-l-4 border-purple-400">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-xs text-purple-600 font-semibold">
                        15 Iunie 2026
                      </p>
                      <p className="font-bold text-gray-900 text-sm">
                        Expirare Contract Închiriere
                      </p>
                    </div>
                    <span className="text-xl">📄</span>
                  </div>
                  <p className="text-xs text-gray-600 mb-2">
                    Preaviz necesar: 30 zile
                  </p>
                  <button className="text-xs text-purple-600 hover:text-purple-700 font-semibold">
                    → Vezi Contractul
                  </button>
                </div>
              </div>
            </div>

            {/* Calendar Legend */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Legendă</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-red-500 rounded"></div>
                  <span className="text-sm text-gray-700">
                    Urgent / Scadență
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-orange-400 rounded"></div>
                  <span className="text-sm text-gray-700">Termen Apropiat</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-blue-400 rounded"></div>
                  <span className="text-sm text-gray-700">
                    Eveniment Planificat
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-purple-400 rounded"></div>
                  <span className="text-sm text-gray-700">
                    Contract / Deadline
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-emerald-500 rounded"></div>
                  <span className="text-sm text-gray-700">Astăzi</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl shadow-md p-6 text-white">
              <h3 className="text-lg font-bold mb-4">Acțiuni Rapide</h3>
              <div className="space-y-2">
                <button className="w-full bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg p-3 text-left transition">
                  <p className="font-semibold text-sm">
                    📥 Extrage termene din document
                  </p>
                </button>
                <button className="w-full bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg p-3 text-left transition">
                  <p className="font-semibold text-sm">
                    🔔 Configurează notificări
                  </p>
                </button>
                <button className="w-full bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg p-3 text-left transition">
                  <p className="font-semibold text-sm">📤 Export în Outlook</p>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Integration Section */}
        <div className="mt-8 bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span>🔗</span> Integrare Calendar Extern
          </h3>
          <p className="text-gray-600 mb-6">
            Sincronizează evenimentele Tether cu calendarul tău preferat.
            Fiecare eveniment va avea un Deep Link către documentul asociat.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border-2 border-emerald-500 bg-emerald-50 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">📧</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Google Calendar</h4>
                  <p className="text-xs text-emerald-600 font-semibold">
                    ✓ Sincronizat
                  </p>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                Toate evenimentele sunt sincronizate automat
              </p>
              <button className="text-sm text-emerald-600 hover:text-emerald-700 font-semibold">
                Gestionează →
              </button>
            </div>

            <div className="border-2 border-gray-300 rounded-lg p-6 hover:border-blue-400 transition">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">📅</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Outlook</h4>
                  <p className="text-xs text-gray-500">Neconectat</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                Conectează contul Microsoft pentru sincronizare
              </p>
              <button className="text-sm text-blue-600 hover:text-blue-700 font-semibold">
                Conectează →
              </button>
            </div>

            <div className="border-2 border-gray-300 rounded-lg p-6 hover:border-purple-400 transition">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🍎</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Apple Calendar</h4>
                  <p className="text-xs text-gray-500">Neconectat</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                Sincronizare via iCloud calendar
              </p>
              <button className="text-sm text-purple-600 hover:text-purple-700 font-semibold">
                Conectează →
              </button>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="mt-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">
            Cum Funcționează Ancorarea în Calendar?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-3">
                <span className="text-2xl">📄</span>
              </div>
              <h4 className="font-bold mb-2">1. Detectare Automată</h4>
              <p className="text-sm text-blue-50">
                AI-ul extrage automat termene și date cheie din documente
                (citații, scadențe, expirări).
              </p>
            </div>
            <div>
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-3">
                <span className="text-2xl">⚓</span>
              </div>
              <h4 className="font-bold mb-2">2. Ancorare (Tethering)</h4>
              <p className="text-sm text-blue-50">
                Fiecare eveniment este &ldquo;ancorat&rdquo; de documentul
                sursă. Nu este doar o dată, ci o legătură permanentă.
              </p>
            </div>
            <div>
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-3">
                <span className="text-2xl">🔔</span>
              </div>
              <h4 className="font-bold mb-2">3. Notificări Proactive</h4>
              <p className="text-sm text-blue-50">
                Primești alerte înainte de termene. Click pe notificare deschide
                documentul și istoricul complet.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
