export default function PreluarePage() {
  return (
    <div className="h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            📥 Preluare Documente
          </h1>
          <p className="text-gray-600">
            The Intake - Poarta prin care documentele tale intră în sistemul
            Tether
          </p>
        </div>
      </div>

      <div className="p-8 max-w-6xl mx-auto">
        {/* Main Upload Area */}
        <div className="bg-white rounded-xl shadow-lg p-12 mb-8 border-2 border-dashed border-gray-300 hover:border-emerald-500 transition-all">
          <div className="text-center">
            <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-5xl">📸</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Scanează sau Încarcă Document
            </h2>
            <p className="text-gray-600 mb-6 max-w-xl mx-auto">
              Trage și plasează un fișier aici sau apasă pentru a selecta.
              Aplicația va detecta automat tipul de document și va extrage
              datele importante.
            </p>
            <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 px-8 rounded-xl transition shadow-lg hover:shadow-xl">
              Selectează Fișier
            </button>
            <div className="mt-4 text-sm text-gray-500">
              sau scanează cu camera mobilului
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Processing Demo */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span>⚡</span> Procesare Automată
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-emerald-50 rounded-lg border-l-4 border-emerald-500">
                <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold">
                  ✓
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">
                    Curățare Imagine
                  </p>
                  <p className="text-sm text-gray-600">
                    Document transformat în format profesional
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-emerald-50 rounded-lg border-l-4 border-emerald-500">
                <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold">
                  ✓
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">
                    Extracție Date (OCR & AI)
                  </p>
                  <p className="text-sm text-gray-600">
                    Identificare: Cine? Ce? Când?
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-400">
                <div className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center">
                  <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">
                    Ancorare în Calendar
                  </p>
                  <p className="text-sm text-gray-600">
                    Detectare termene și scadențe...
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Smart Tag Confirmation Demo */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span>🎯</span> Confirmare Inteligentă
            </h3>
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 border-2 border-emerald-200">
              <div className="mb-4">
                <div className="text-sm text-gray-600 mb-2">
                  Tether a recunoscut:
                </div>
                <div className="bg-white rounded-lg p-4 mb-4">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-12 h-12 bg-blue-100 rounded flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">📄</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 mb-1">
                        Factură Utilități
                      </h4>
                      <div className="space-y-1 text-sm">
                        <p className="text-gray-700">
                          <span className="font-semibold">De la:</span> Orange
                          România
                        </p>
                        <p className="text-gray-700">
                          <span className="font-semibold">Suma:</span> 450 RON
                        </p>
                        <p className="text-red-600 font-semibold">
                          <span className="font-semibold">Scadență:</span> 20
                          Februarie 2026
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-semibold">
                      Factură
                    </span>
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs rounded-full font-semibold">
                      Utilități
                    </span>
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full font-semibold">
                      Orange
                    </span>
                  </div>

                  <p className="text-sm text-gray-700 italic">
                    &ldquo;Îl ancorez (tether) în dosarul Utilități?&rdquo;
                  </p>
                </div>

                <div className="space-y-2">
                  <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-6 rounded-lg transition shadow hover:shadow-lg">
                    ✓ Da, ancorează-l!
                  </button>
                  <button className="w-full bg-white hover:bg-gray-50 text-gray-700 font-semibold py-2 px-6 rounded-lg border-2 border-gray-300 transition">
                    + Adaugă o notă
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Smart Connectors Section */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span>🔗</span> Conectori Automați (Smart Connectors)
          </h3>
          <p className="text-gray-600 mb-6">
            Conectează-te la portalurile oficiale pentru preluare automată a
            documentelor
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border-2 border-gray-200 rounded-lg p-4 hover:border-emerald-400 transition">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🏛️</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">ANAF / SPV</h4>
                  <p className="text-xs text-emerald-600 font-semibold">
                    ✓ Conectat
                  </p>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                Preia automat decizii, somații, termene de plată
              </p>
              <div className="text-xs text-gray-500 bg-gray-50 rounded p-2">
                Ultimă verificare: Acum 15 minute
              </div>
            </div>

            <div className="border-2 border-gray-200 rounded-lg p-4 hover:border-emerald-400 transition">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">⚖️</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Portal Instanțe</h4>
                  <p className="text-xs text-emerald-600 font-semibold">
                    ✓ Conectat
                  </p>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                Citații, termene de judecată, hotărâri
              </p>
              <div className="text-xs text-gray-500 bg-gray-50 rounded p-2">
                2 documente noi astăzi
              </div>
            </div>

            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-emerald-400 transition cursor-pointer">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">➕</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Adaugă Portal</h4>
                  <p className="text-xs text-gray-500">Neconectat</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                Conectează un nou portal oficial
              </p>
              <button className="text-sm text-emerald-600 font-semibold hover:text-emerald-700">
                Configurează →
              </button>
            </div>
          </div>
        </div>

        {/* Recent Intakes / History */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <span>📋</span> Ultimele Preluări
            </h3>
            <button className="text-sm text-emerald-600 hover:text-emerald-700 font-semibold">
              Vezi toate →
            </button>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-xl">📄</span>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">
                  Factură Orange - 450 RON
                </h4>
                <p className="text-sm text-gray-600">
                  Preluat automat din Portal SPV
                </p>
                <p className="text-xs text-gray-500 mt-1">Acum 15 minute</p>
              </div>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs rounded-full font-semibold">
                  Ancorat
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-xl">📑</span>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">
                  Citație Dosar 44/2026
                </h4>
                <p className="text-sm text-gray-600">
                  Preluat din Portal Instanțe
                </p>
                <p className="text-xs text-gray-500 mt-1">Acum 1 oră</p>
              </div>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs rounded-full font-semibold">
                  Ancorat
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-xl">📋</span>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">
                  Contract Închiriere Sediu
                </h4>
                <p className="text-sm text-gray-600">Scanat manual</p>
                <p className="text-xs text-gray-500 mt-1">Acum 2 ore</p>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1 bg-red-100 text-red-700 text-xs rounded-full font-semibold hover:bg-red-200 transition">
                  Anulează
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
