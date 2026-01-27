export default function ConversatiiPage() {
  return (
    <div className="h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            💬 Conversații
          </h1>
          <p className="text-gray-600">
            The Debates - Inbox centralizat pentru toate discuțiile pe marginea
            documentelor
          </p>
        </div>
      </div>

      <div className="p-8 max-w-7xl mx-auto">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Conversații Active</p>
                <p className="text-3xl font-bold text-blue-600 mt-1">18</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">💬</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Mesaje Necitite</p>
                <p className="text-3xl font-bold text-red-600 mt-1">7</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">🔔</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Mențiuni</p>
                <p className="text-3xl font-bold text-purple-600 mt-1">3</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">@</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Rezolvate Azi</p>
                <p className="text-3xl font-bold text-green-600 mt-1">5</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">✓</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Conversation List */}
          <div className="lg:col-span-2 space-y-4">
            {/* Filters */}
            <div className="bg-white rounded-xl shadow-md p-4">
              <div className="flex flex-wrap gap-2">
                <button className="px-4 py-2 bg-emerald-500 text-white rounded-lg font-semibold text-sm">
                  Toate
                </button>
                <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-semibold text-sm">
                  Necitite
                </button>
                <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-semibold text-sm">
                  Mențiuni
                </button>
                <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-semibold text-sm">
                  Rezolvate
                </button>
                <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-semibold text-sm">
                  User2Doc (AI)
                </button>
                <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-semibold text-sm">
                  User2User
                </button>
              </div>
            </div>

            {/* Conversation Cards */}
            <div className="space-y-4">
              {/* Active Conversation 1 */}
              <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition overflow-hidden border-l-4 border-red-500">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full">
                          3 mesaje noi
                        </span>
                        <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded-full">
                          Contract
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">
                        Contract Închiriere Sediu
                      </h3>
                      <p className="text-sm text-gray-600">
                        Imobiliare S.A. - Expiră: 15.06.2026
                      </p>
                    </div>
                    <button className="text-emerald-600 hover:text-emerald-700 font-semibold text-sm">
                      Deschide →
                    </button>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4 mb-3">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                        CA
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-gray-900 text-sm">
                            Coleg A
                          </span>
                          <span className="text-xs text-gray-500">
                            Acum 2 ore
                          </span>
                        </div>
                        <p className="text-sm text-gray-700">
                          Ești sigur că acceptăm răspunderea asta? Mi se pare
                          riscantă clauza 4.2.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span>👥 3 participanți</span>
                    <span>💬 8 mesaje</span>
                    <span>📄 Art. 4.2 ancorat</span>
                  </div>
                </div>
              </div>

              {/* Active Conversation 2 - User2Doc (AI) */}
              <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition overflow-hidden border-l-4 border-blue-500">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">
                          User2Doc
                        </span>
                        <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                          Factură
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">
                        Factură Orange - 450 RON
                      </h3>
                      <p className="text-sm text-gray-600">
                        Utilități - Scadență: 20.02.2026
                      </p>
                    </div>
                    <button className="text-emerald-600 hover:text-emerald-700 font-semibold text-sm">
                      Deschide →
                    </button>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4 mb-3">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                        🤖
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-gray-900 text-sm">
                            Tether AI
                          </span>
                          <span className="text-xs text-gray-500">
                            Acum 1 oră
                          </span>
                        </div>
                        <p className="text-sm text-gray-700">
                          <strong>Întrebare:</strong> Care este suma totală cu
                          TVA?
                        </p>
                        <p className="text-sm text-emerald-700 mt-2 bg-white rounded p-2 border-l-2 border-emerald-500">
                          <strong>Răspuns:</strong> Suma totală este 536.50 RON
                          (450 RON + 86.50 RON TVA 19%).
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span>🤖 Chat AI</span>
                    <span>💬 4 întrebări</span>
                    <span>📍 Răspunsuri ancorate</span>
                  </div>
                </div>
              </div>

              {/* Resolved Conversation */}
              <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition overflow-hidden border-l-4 border-green-500 opacity-75">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                          ✓ Rezolvată
                        </span>
                        <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs font-bold rounded-full">
                          Decizie
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">
                        Decizie ANAF - Scadență plată
                      </h3>
                      <p className="text-sm text-gray-600">
                        Portal SPV - Scadență: 25.01.2026
                      </p>
                    </div>
                    <button className="text-gray-500 hover:text-gray-700 font-semibold text-sm">
                      Vezi →
                    </button>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4 mb-3">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                        CB
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-gray-900 text-sm">
                            Contabil
                          </span>
                          <span className="text-xs text-gray-500">Ieri</span>
                        </div>
                        <p className="text-sm text-gray-700">
                          Am verificat și am aprobat plata. Marcat ca rezolvat.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span>👥 2 participanți</span>
                    <span>💬 5 mesaje</span>
                    <span>✓ Finalizat ieri</span>
                  </div>
                </div>
              </div>

              {/* Mention Alert */}
              <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition overflow-hidden border-l-4 border-purple-500">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded-full">
                          @ Mențiune
                        </span>
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">
                          Citație
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">
                        Citație Dosar 44/2026
                      </h3>
                      <p className="text-sm text-gray-600">
                        Portal Instanțe - Termen: 14.02.2026
                      </p>
                    </div>
                    <button className="text-emerald-600 hover:text-emerald-700 font-semibold text-sm">
                      Deschide →
                    </button>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4 mb-3">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                        AV
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-gray-900 text-sm">
                            Avocat
                          </span>
                          <span className="text-xs text-gray-500">
                            Acum 30 minute
                          </span>
                        </div>
                        <p className="text-sm text-gray-700">
                          <span className="bg-purple-200 text-purple-900 px-1 rounded">
                            @Tu
                          </span>{" "}
                          Pregătiți probele pentru termenul din 14 februarie?
                          Trebuie să depunem dosarul până luni.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span>👥 4 participanți</span>
                    <span>💬 12 mesaje</span>
                    <span>⏰ Urgent</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar - Filters & Team */}
          <div className="space-y-6">
            {/* Quick Filters */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Filtrare Rapidă
              </h3>
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded">
                  <input
                    type="checkbox"
                    className="w-5 h-5 text-emerald-500"
                    defaultChecked
                  />
                  <span className="text-sm text-gray-700">Doar mesaje noi</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded">
                  <input type="checkbox" className="w-5 h-5 text-emerald-500" />
                  <span className="text-sm text-gray-700">
                    Doar mențiuni (@tu)
                  </span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded">
                  <input type="checkbox" className="w-5 h-5 text-emerald-500" />
                  <span className="text-sm text-gray-700">
                    Ascunde rezolvate
                  </span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded">
                  <input type="checkbox" className="w-5 h-5 text-emerald-500" />
                  <span className="text-sm text-gray-700">
                    Doar conversații urgente
                  </span>
                </label>
              </div>
            </div>

            {/* Team Members */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Echipa Ta
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                    CA
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm text-gray-900">
                      Coleg A
                    </p>
                    <p className="text-xs text-gray-500">
                      5 conversații active
                    </p>
                  </div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>

                <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
                  <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                    CB
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm text-gray-900">
                      Contabil
                    </p>
                    <p className="text-xs text-gray-500">
                      3 conversații active
                    </p>
                  </div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>

                <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
                  <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                    AV
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm text-gray-900">
                      Avocat
                    </p>
                    <p className="text-xs text-gray-500">
                      8 conversații active
                    </p>
                  </div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                </div>

                <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
                  <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center font-bold">
                    🤖
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm text-gray-900">
                      Tether AI
                    </p>
                    <p className="text-xs text-gray-500">Disponibil 24/7</p>
                  </div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Conversation Types */}
            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl shadow-md p-6">
              <h3 className="text-lg font-bold text-white mb-4">
                Tipuri de Conversații
              </h3>
              <div className="space-y-3 text-sm">
                <div className="bg-white bg-opacity-20 rounded-lg p-3 backdrop-blur-sm">
                  <p className="font-semibold text-white mb-1">🤖 User2Doc</p>
                  <p className="text-xs text-white text-opacity-95">
                    Întreabă documentul direct. AI-ul răspunde cu surse
                    ancorate.
                  </p>
                </div>
                <div className="bg-white bg-opacity-20 rounded-lg p-3 backdrop-blur-sm">
                  <p className="font-semibold text-white mb-1">👥 User2User</p>
                  <p className="text-xs text-white text-opacity-95">
                    Discuții pe marginea paragrafelor. Comentariile rămân
                    ancorate.
                  </p>
                </div>
                <div className="bg-white bg-opacity-20 rounded-lg p-3 backdrop-blur-sm">
                  <p className="font-semibold text-white mb-1">📁 User2Group</p>
                  <p className="text-xs text-white text-opacity-95">
                    Chat general pentru dosar. Strategii și decizii la nivel
                    înalt.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="mt-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">
            De ce documentele devin conversații?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-3">
                <span className="text-2xl">💭</span>
              </div>
              <h4 className="font-bold mb-2">Context Permanent</h4>
              <p className="text-sm text-blue-50">
                Peste 5 ani, cineva din primărie poate vedea nu doar actul, ci
                și DE CE a fost aprobat astfel. Audit trail complet.
              </p>
            </div>
            <div>
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-3">
                <span className="text-2xl">📍</span>
              </div>
              <h4 className="font-bold mb-2">Ancorare Precisă</h4>
              <p className="text-sm text-blue-50">
                Comentariile nu se pierd pe WhatsApp sau Email. Sunt legate
                direct de paragraful discutat, pentru totdeauna.
              </p>
            </div>
            <div>
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-3">
                <span className="text-2xl">🤖</span>
              </div>
              <h4 className="font-bold mb-2">Inteligență Conversațională</h4>
              <p className="text-sm text-blue-50">
                AI-ul nu doar răspunde, ci subliniază sursa în document. Știi
                exact unde se află informația.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
