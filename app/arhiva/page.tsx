"use client";

import { useState } from "react";

export default function ArhivaPage() {
  const [viewMode, setViewMode] = useState<"list" | "document">("list");

  return (
    <div className="h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            📁 Arhiva Documentelor
          </h1>
          <p className="text-gray-600">
            The Archive - Biblioteca ta inteligentă de documente ancorate
          </p>
        </div>
      </div>

      <div className="p-8 max-w-7xl mx-auto">
        {viewMode === "list" ? (
          <>
            {/* Search Bar */}
            <div className="mb-6">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Căutare semantică... (ex: 'Contractul de închiriere de la depozitul din Cluj' sau 'Actul semnat cu domnul Ionescu vara trecută')"
                  className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:outline-none shadow-sm"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-2xl">
                  🔍
                </span>
              </div>
            </div>

            {/* Filter Navigation - Ancore (Not Folders!) */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <button className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition border-2 border-transparent hover:border-emerald-400 text-left">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl">👤</span>
                  <h3 className="font-bold text-gray-900">După Entitate</h3>
                </div>
                <p className="text-sm text-gray-600">
                  Clienți, Furnizori, Parteneri
                </p>
              </button>

              <button className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition border-2 border-transparent hover:border-emerald-400 text-left">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl">📅</span>
                  <h3 className="font-bold text-gray-900">După Timp</h3>
                </div>
                <p className="text-sm text-gray-600">Cronologie, Perioade</p>
              </button>

              <button className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition border-2 border-transparent hover:border-emerald-400 text-left">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl">📋</span>
                  <h3 className="font-bold text-gray-900">După Tip</h3>
                </div>
                <p className="text-sm text-gray-600">
                  Contracte, Facturi, Decizii
                </p>
              </button>

              <button className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition border-2 border-transparent hover:border-emerald-400 text-left">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl">⚡</span>
                  <h3 className="font-bold text-gray-900">După Stare</h3>
                </div>
                <p className="text-sm text-gray-600">Active, Finalizate</p>
              </button>
            </div>

            {/* Smart Stacking - Three Categories */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-md p-6 border-t-4 border-red-500">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <span>🔥</span> Stiva de Acțiune
                  </h3>
                  <span className="bg-red-100 text-red-700 text-xs font-bold px-3 py-1 rounded-full">
                    5
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Documente cu termene limită
                </p>
                <div className="space-y-2 text-sm text-gray-700">
                  <div className="p-2 bg-red-50 rounded hover:bg-red-100 cursor-pointer">
                    → Decizie ANAF - Termen: 25 Ian
                  </div>
                  <div className="p-2 bg-red-50 rounded hover:bg-red-100 cursor-pointer">
                    → Citație Dosar 44 - Termen: 14 Feb
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 border-t-4 border-blue-500">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <span>💬</span> Stiva de Discuție
                  </h3>
                  <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">
                    8
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Documente cu conversații active
                </p>
                <div className="space-y-2 text-sm text-gray-700">
                  <div className="p-2 bg-blue-50 rounded hover:bg-blue-100 cursor-pointer">
                    → Contract Popescu - 3 mesaje noi
                  </div>
                  <div className="p-2 bg-blue-50 rounded hover:bg-blue-100 cursor-pointer">
                    → Factură Orange - 1 întrebare
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 border-t-4 border-gray-400">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <span>📦</span> Stiva de Referință
                  </h3>
                  <span className="bg-gray-100 text-gray-700 text-xs font-bold px-3 py-1 rounded-full">
                    234
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Arhivă - Trecutul conservat
                </p>
                <div className="space-y-2 text-sm text-gray-700">
                  <div className="p-2 bg-gray-50 rounded hover:bg-gray-100 cursor-pointer">
                    → Contracte 2023-2024
                  </div>
                  <div className="p-2 bg-gray-50 rounded hover:bg-gray-100 cursor-pointer">
                    → Facturi arhivate
                  </div>
                </div>
              </div>
            </div>

            {/* Biblioraft Visual Metaphor */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <span>📚</span> Bibliorafturi Digitale
                </h3>
                <button className="text-sm text-emerald-600 hover:text-emerald-700 font-semibold">
                  + Adaugă Biblioraft
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="border-2 border-emerald-500 bg-emerald-50 rounded-lg p-4 cursor-pointer hover:shadow-md transition">
                  <div className="text-4xl mb-2 text-center">📗</div>
                  <h4 className="font-bold text-center text-gray-900 text-sm">
                    Contabilitate 2025
                  </h4>
                  <p className="text-xs text-center text-gray-600 mt-1">
                    87 documente
                  </p>
                </div>

                <div className="border-2 border-blue-500 bg-blue-50 rounded-lg p-4 cursor-pointer hover:shadow-md transition">
                  <div className="text-4xl mb-2 text-center">📘</div>
                  <h4 className="font-bold text-center text-gray-900 text-sm">
                    Litigii în curs
                  </h4>
                  <p className="text-xs text-center text-gray-600 mt-1">
                    23 documente
                  </p>
                </div>

                <div className="border-2 border-purple-500 bg-purple-50 rounded-lg p-4 cursor-pointer hover:shadow-md transition">
                  <div className="text-4xl mb-2 text-center">📙</div>
                  <h4 className="font-bold text-center text-gray-900 text-sm">
                    Contracte Active
                  </h4>
                  <p className="text-xs text-center text-gray-600 mt-1">
                    45 documente
                  </p>
                </div>

                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 cursor-pointer hover:border-emerald-400 transition">
                  <div className="text-4xl mb-2 text-center">➕</div>
                  <h4 className="font-bold text-center text-gray-900 text-sm">
                    Nou
                  </h4>
                  <p className="text-xs text-center text-gray-600 mt-1">
                    Creează biblioraft
                  </p>
                </div>
              </div>
            </div>

            {/* Document Table */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <span>📋</span> Toate Documentele
                </h3>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                        Document
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                        Sursa
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                        Data Cheie
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                        Discuție
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                        Acțiuni
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr
                      className="hover:bg-gray-50 cursor-pointer"
                      onClick={() => setViewMode("document")}
                    >
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold text-gray-900">
                            Contract Închiriere Sediu
                          </p>
                          <div className="flex gap-2 mt-2">
                            <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full">
                              Contract
                            </span>
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                              Imobiliare S.A.
                            </span>
                            <button className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full hover:bg-gray-200">
                              + Ancoră
                            </button>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        Scanat Manual
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-red-600 font-semibold">
                          Expiră: 15.06.2026
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-semibold">
                          3 mesaje noi
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button className="text-emerald-600 hover:text-emerald-700 font-semibold text-sm">
                          Deschide →
                        </button>
                      </td>
                    </tr>

                    <tr className="hover:bg-gray-50 cursor-pointer">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold text-gray-900">
                            Decizie ANAF
                          </p>
                          <div className="flex gap-2 mt-2">
                            <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full">
                              Decizie
                            </span>
                            <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded-full">
                              Fiscal
                            </span>
                            <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full">
                              Urgent
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        Portal SPV (Auto)
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-red-600 font-semibold">
                          Scadență: 25.01.2026
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-xs text-gray-500">
                          Fără conversații
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button className="text-emerald-600 hover:text-emerald-700 font-semibold text-sm">
                          Deschide →
                        </button>
                      </td>
                    </tr>

                    <tr className="hover:bg-gray-50 cursor-pointer">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold text-gray-900">
                            Citație Dosar 44/2026
                          </p>
                          <div className="flex gap-2 mt-2">
                            <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full">
                              Citație
                            </span>
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                              Dosar 44/2026
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        Portal Instanțe
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-orange-600 font-semibold">
                          Termen: 14.02.2026
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full font-semibold">
                          &ldquo;Pregătiți probele?&rdquo;
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button className="text-emerald-600 hover:text-emerald-700 font-semibold text-sm">
                          Deschide →
                        </button>
                      </td>
                    </tr>

                    <tr className="hover:bg-gray-50 cursor-pointer">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold text-gray-900">
                            Factură Orange - 450 RON
                          </p>
                          <div className="flex gap-2 mt-2">
                            <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                              Factură
                            </span>
                            <span className="px-2 py-1 bg-teal-100 text-teal-700 text-xs rounded-full">
                              Utilități
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        Portal SPV (Auto)
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-600">
                          Emisă: 15.01.2026
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-semibold">
                          1 mesaj
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button className="text-emerald-600 hover:text-emerald-700 font-semibold text-sm">
                          Deschide →
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        ) : (
          /* Document Split View - 70% Document / 30% Debate */
          <div className="bg-white rounded-xl shadow-lg overflow-hidden h-[calc(100vh-200px)]">
            <div className="flex h-full">
              {/* Left: Document View (70%) */}
              <div className="flex-[7] border-r border-gray-200 overflow-y-auto">
                <div className="p-6 border-b border-gray-200 bg-gray-50">
                  <button
                    onClick={() => setViewMode("list")}
                    className="text-emerald-600 hover:text-emerald-700 font-semibold text-sm mb-4"
                  >
                    ← Înapoi la listă
                  </button>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Contract Închiriere Sediu
                  </h2>
                  <div className="flex gap-2 mb-4">
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs rounded-full">
                      Contract
                    </span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                      Imobiliare S.A.
                    </span>
                    <span className="px-3 py-1 bg-red-100 text-red-700 text-xs rounded-full">
                      Expiră: 15.06.2026
                    </span>
                  </div>
                  <div className="flex gap-3">
                    <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-sm font-semibold">
                      📥 Descarcă
                    </button>
                    <button className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg text-sm font-semibold">
                      🖨️ Printează
                    </button>
                    <button className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg text-sm font-semibold">
                      🏷️ Modifică Ancore
                    </button>
                  </div>
                </div>

                {/* Document Content (Mock) */}
                <div className="p-8">
                  <div className="bg-white border-2 border-gray-200 rounded-lg p-8 shadow-inner">
                    <div className="text-center mb-6">
                      <h3 className="text-xl font-bold text-gray-900">
                        CONTRACT DE ÎNCHIRIERE
                      </h3>
                      <p className="text-sm text-gray-600 mt-2">
                        Nr. 2024/145 - 15 Iunie 2024
                      </p>
                    </div>

                    <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
                      <p>
                        <strong>Art. 1 - Părțile contractante:</strong>
                      </p>
                      <p>
                        Locator: IMOBILIARE S.A., CUI 12345678, cu sediul în
                        București...
                      </p>
                      <p>
                        Locatar: COMPANIA NOASTRĂ S.R.L., CUI 87654321, cu
                        sediul în Cluj...
                      </p>

                      <p className="mt-6">
                        <strong>Art. 2 - Obiectul contractului:</strong>
                      </p>
                      <p>
                        Închirierea spațiului comercial situat în Cluj-Napoca,
                        Str. Memorandumului nr. 28, suprafață 150 mp, pentru o
                        perioadă de 24 luni.
                      </p>

                      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 my-4">
                        <p className="font-semibold text-gray-900 mb-2">
                          💬 Conversație pe acest paragraf:
                        </p>
                        <p className="text-sm italic text-gray-700">
                          &ldquo;Ești sigur că acceptăm răspunderea asta?&rdquo;
                          - Coleg A
                        </p>
                      </div>

                      <p className="mt-6">
                        <strong>Art. 3 - Durata:</strong>
                      </p>
                      <p>
                        Contractul este valabil de la 15.06.2024 până la{" "}
                        <span className="bg-red-100 text-red-700 font-bold px-2 py-1 rounded">
                          15.06.2026
                        </span>
                        , cu posibilitate de prelungire.
                      </p>

                      <p className="mt-6">
                        <strong>Art. 4 - Chiria:</strong>
                      </p>
                      <p>
                        Chiria lunară este de 1.500 EUR + TVA, plătibilă până în
                        data de 5 a fiecărei luni.
                      </p>

                      <div className="bg-blue-50 border-l-4 border-blue-400 p-4 my-4">
                        <p className="text-sm text-gray-700">
                          🤖 <strong>AI Detection:</strong> Am identificat 3
                          clauze importante și 2 termene cheie în acest
                          contract.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Cross-Tethering - Related Documents */}
                  <div className="mt-8 p-6 bg-emerald-50 border-2 border-emerald-200 rounded-lg">
                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <span>🔗</span> Documente Ancorate (Cross-Tethering)
                    </h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Există 3 Facturi și un Act Adițional legate de acest
                      contract.
                    </p>
                    <div className="space-y-2">
                      <button className="w-full text-left p-3 bg-white hover:bg-emerald-100 rounded-lg transition text-sm">
                        → Factură Chirie Ianuarie 2026
                      </button>
                      <button className="w-full text-left p-3 bg-white hover:bg-emerald-100 rounded-lg transition text-sm">
                        → Factură Chirie Decembrie 2025
                      </button>
                      <button className="w-full text-left p-3 bg-white hover:bg-emerald-100 rounded-lg transition text-sm">
                        → Act Adițional - Modificare Clauză 4
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Debate Panel (30%) */}
              <div className="flex-[3] bg-gray-50 overflow-y-auto">
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span>💭</span> The Debate
                  </h3>

                  {/* User2Doc - Chat with AI */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">
                      🤖 Întreabă Documentul
                    </h4>
                    <div className="space-y-3 mb-3">
                      <div className="bg-blue-100 rounded-lg p-3">
                        <p className="text-sm text-gray-800">
                          Care este perioada de preaviz în acest contract?
                        </p>
                        <p className="text-xs text-gray-600 mt-1">Tu - 10:30</p>
                      </div>
                      <div className="bg-white rounded-lg p-3 border-2 border-emerald-200">
                        <p className="text-sm text-gray-800 mb-2">
                          Perioada de preaviz este de{" "}
                          <strong>30 de zile</strong> înainte de expirare,
                          conform Art. 7 al contractului.
                        </p>
                        <p className="text-xs text-emerald-600 font-semibold">
                          📍 Găsit în Art. 7, linia 45
                        </p>
                      </div>
                    </div>
                    <input
                      type="text"
                      placeholder="Pune o întrebare..."
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none text-sm"
                    />
                  </div>

                  {/* User2User - Team Chat */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">
                      👥 Conversații Echipă
                    </h4>
                    <div className="space-y-3 mb-3">
                      <div className="bg-purple-100 rounded-lg p-3">
                        <p className="text-sm text-gray-800">
                          Ești sigur că acceptăm răspunderea asta?
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          Coleg A - Ieri, 15:20
                        </p>
                      </div>
                      <div className="bg-white rounded-lg p-3 border-2 border-gray-200">
                        <p className="text-sm text-gray-800">
                          Da, am verificat cu departamentul juridic. Este
                          standard pentru astfel de contracte.
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          Tu - Ieri, 16:45
                        </p>
                      </div>
                      <div className="bg-green-100 rounded-lg p-3">
                        <p className="text-sm text-gray-800">
                          Perfect, atunci aprobăm. Marcați ca rezolvat.
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          Coleg A - Astăzi, 09:10
                        </p>
                      </div>
                    </div>
                    <input
                      type="text"
                      placeholder="Scrie un mesaj..."
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none text-sm"
                    />
                  </div>

                  {/* Audit Trail */}
                  <div className="border-t-2 border-gray-200 pt-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">
                      📜 Audit Trail
                    </h4>
                    <div className="space-y-2 text-xs text-gray-600">
                      <div className="p-2 bg-white rounded">
                        <p className="font-semibold">Document încărcat</p>
                        <p>15 Iunie 2024, 10:00 - Admin</p>
                      </div>
                      <div className="p-2 bg-white rounded">
                        <p className="font-semibold">Conversație adăugată</p>
                        <p>23 Ianuarie 2026, 15:20 - Coleg A</p>
                      </div>
                      <div className="p-2 bg-white rounded">
                        <p className="font-semibold">Document vizualizat</p>
                        <p>24 Ianuarie 2026, 09:13 - Tu</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
