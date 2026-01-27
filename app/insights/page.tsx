import {
  ChartBarIcon,
  SearchIcon,
  WarningIcon,
  CogIcon,
  TrendingUpIcon,
  AlertIcon,
  RocketIcon,
} from "@/components/Icons";

export default function InsightsPage() {
  return (
    <div className="h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2">
            <ChartBarIcon className="w-8 h-8 text-emerald-600" />
            Analize & Insight
          </h1>
          <p className="text-gray-600">
            Time-Series Analysis - Tendințe, modele și predicții asupra fluxului
            de documente și performanței echipei
          </p>
        </div>
      </div>

      <div className="p-8 max-w-7xl mx-auto">
        {/* Key Metrics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-emerald-500">
            <div className="text-sm text-gray-600 mb-2">Documente luna asta</div>
            <div className="text-3xl font-bold text-gray-900">152</div>
            <p className="text-sm text-emerald-600 font-semibold mt-2">
              ↑ 12% vs luna trecută
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <div className="text-sm text-gray-600 mb-2">Timp mediu procesare</div>
            <div className="text-3xl font-bold text-gray-900">2.3 ore</div>
            <p className="text-sm text-blue-600 font-semibold mt-2">
              ↓ 15% îmbunătățit
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
            <div className="text-sm text-gray-600 mb-2">Termene ratate</div>
            <div className="text-3xl font-bold text-gray-900">5</div>
            <p className="text-sm text-red-600 font-semibold mt-2">
              3 în Q4 (sezon rău)
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
            <div className="text-sm text-gray-600 mb-2">Acuratețe AI</div>
            <div className="text-3xl font-bold text-gray-900">94.2%</div>
            <p className="text-sm text-purple-600 font-semibold mt-2">
              ↑ 2.1% în ultimele 30 zile
            </p>
          </div>
        </div>

        {/* Patterns & Insights Section */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <SearchIcon className="w-6 h-6 text-emerald-600" />
            Modele Identificate
          </h2>

          <div className="space-y-4">
            {/* Pattern 1: Q4 Deadline Spike */}
            <div className="border-l-4 border-red-500 bg-red-50 p-5 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                   <AlertIcon className="w-5 h-5 text-red-600" />
                   Vârf de termene în Q4
                </h3>
                <span className="px-3 py-1 bg-red-200 text-red-700 text-xs rounded-full font-semibold">
                  Recurrent
                </span>
              </div>
              <p className="text-sm text-gray-700 mb-3">
                Analiza ultimilor 3 ani arată că 65% din termenele ratate apar în
                octombrie-decembrie. Rată de neregrespectare: 18% în Q4 vs 3% în
                alte sezoane.
              </p>
              <div className="bg-white rounded p-3 mb-3">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-semibold text-gray-600">
                    2023:
                  </span>
                  <div className="flex-1 bg-red-200 rounded h-6">
                    <div className="bg-red-500 h-full rounded" style={{ width: "18%" }}></div>
                  </div>
                  <span className="text-sm font-semibold text-gray-700">18%</span>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-semibold text-gray-600">
                    2024:
                  </span>
                  <div className="flex-1 bg-red-200 rounded h-6">
                    <div className="bg-red-500 h-full rounded" style={{ width: "17%" }}></div>
                  </div>
                  <span className="text-sm font-semibold text-gray-700">17%</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-gray-600">
                    2025:
                  </span>
                  <div className="flex-1 bg-red-200 rounded h-6">
                    <div className="bg-red-500 h-full rounded" style={{ width: "16%" }}></div>
                  </div>
                  <span className="text-sm font-semibold text-gray-700">16%</span>
                </div>
              </div>
              <button className="text-sm text-red-600 font-semibold hover:text-red-700">
                Vezi recomandări de acțiune →
              </button>
            </div>

            {/* Pattern 2: Document Type Trend */}
            <div className="border-l-4 border-emerald-500 bg-emerald-50 p-5 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                   <TrendingUpIcon className="w-5 h-5 text-emerald-600" />
                   Creștere documente de tip &ldquo;Contracte&rdquo;
                </h3>
                <span className="px-3 py-1 bg-emerald-200 text-emerald-700 text-xs rounded-full font-semibold">
                  Tendință pozitivă
                </span>
              </div>
              <p className="text-sm text-gray-700 mb-3">
                Contractele cresc cu 23% an peste an. În ultimele 6 luni: 340
                contracte vs 210 în perioada anterioară. Sugestie: echipa ta se
                concentrează pe relații pe termen lung.
              </p>
              <div className="bg-white rounded p-3">
                <div className="text-xs text-gray-500 mb-2">
                  Distribuție documente (ultimi 12 luni)
                </div>
                <div className="flex items-end gap-1 h-20">
                  <div className="flex-1 bg-blue-200 rounded-t flex flex-col items-center justify-end pb-2">
                    <div className="text-xs font-semibold text-blue-700">
                      Facturi
                    </div>
                  </div>
                  <div className="flex-1 bg-emerald-400 rounded-t flex flex-col items-center justify-end pb-2 h-32">
                    <div className="text-xs font-semibold text-emerald-700">
                      Contracte
                    </div>
                  </div>
                  <div className="flex-1 bg-purple-200 rounded-t flex flex-col items-center justify-end pb-2 h-24">
                    <div className="text-xs font-semibold text-purple-700">
                      Note
                    </div>
                  </div>
                  <div className="flex-1 bg-orange-200 rounded-t flex flex-col items-center justify-end pb-2 h-16">
                    <div className="text-xs font-semibold text-orange-700">
                      Alte
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Pattern 3: Team Performance */}
            <div className="border-l-4 border-blue-500 bg-blue-50 p-5 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                   <RocketIcon className="w-5 h-5 text-blue-600" />
                   Îmbunătățire viteza echipă
                </h3>
                <span className="px-3 py-1 bg-blue-200 text-blue-700 text-xs rounded-full font-semibold">
                  Excelent
                </span>
              </div>
              <p className="text-sm text-gray-700 mb-3">
                Echipa ta a îmbunătățit cu 23% viteza de procesare în ultimele 90
                de zile. Timp mediu a scăzut de la 3.1 ore la 2.3 ore/document.
              </p>
              <div className="bg-white rounded p-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-gray-600 w-24">
                      Ion T.
                    </span>
                    <div className="flex-1 bg-gray-200 rounded h-6">
                      <div className="bg-blue-500 h-full rounded" style={{ width: "92%" }}></div>
                    </div>
                    <span className="text-sm font-semibold text-gray-700">
                      2.1 ore
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-gray-600 w-24">
                      Maria A.
                    </span>
                    <div className="flex-1 bg-gray-200 rounded h-6">
                      <div className="bg-blue-500 h-full rounded" style={{ width: "78%" }}></div>
                    </div>
                    <span className="text-sm font-semibold text-gray-700">
                      2.7 ore
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-gray-600 w-24">
                      Andrei P.
                    </span>
                    <div className="flex-1 bg-gray-200 rounded h-6">
                      <div className="bg-blue-500 h-full rounded" style={{ width: "65%" }}></div>
                    </div>
                    <span className="text-sm font-semibold text-gray-700">
                      3.2 ore
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Pattern 4: Anomaly Detection */}
            <div className="border-l-4 border-orange-500 bg-orange-50 p-5 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                   <AlertIcon className="w-5 h-5 text-orange-600" />
                   Anomalie detectată
                </h3>
                <span className="px-3 py-1 bg-orange-200 text-orange-700 text-xs rounded-full font-semibold">
                  Atenție
                </span>
              </div>
              <p className="text-sm text-gray-700 mb-3">
                Spike neobișnuit în documentele urgent: 34 documente urgent în
                ultima săptămână vs media de 8/săptămână. Posibile cauze: nouă
                litigație, urgență client, back-log.
              </p>
              <div className="bg-white rounded p-3">
                <div className="flex items-end gap-1 h-20">
                  <div
                    className="flex-1 bg-orange-300 rounded-t"
                    style={{ height: "20%" }}
                  ></div>
                  <div
                    className="flex-1 bg-orange-300 rounded-t"
                    style={{ height: "22%" }}
                  ></div>
                  <div
                    className="flex-1 bg-orange-300 rounded-t"
                    style={{ height: "19%" }}
                  ></div>
                  <div
                    className="flex-1 bg-orange-500 rounded-t"
                    style={{ height: "100%" }}
                  ></div>
                </div>
                <div className="text-xs text-center text-gray-600 mt-2">
                  Ultimele 4 săptămâni
                </div>
              </div>
              <button className="text-sm text-orange-600 font-semibold hover:text-orange-700 mt-2">
                Analizează sursa →
              </button>
            </div>
          </div>
        </div>

        {/* Forecasts Section */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <span>🔮</span> Predicții & Prognoze
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Forecast 1: Document Volume */}
            <div className="border-2 border-gray-200 rounded-lg p-5">
              <h3 className="font-bold text-gray-900 mb-3">
                📈 Volum documente - Luna februarie
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Pe baza tendinței actuale și a factorilor sezonieri, se estimează:
              </p>
              <div className="bg-blue-50 rounded-lg p-4 mb-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-gray-700">
                    Estimare optimistă:
                  </span>
                  <span className="text-lg font-bold text-blue-600">185</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-gray-700">
                    Estimare realistă:
                  </span>
                  <span className="text-lg font-bold text-blue-600">162</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-700">
                    Estimare conservatoare:
                  </span>
                  <span className="text-lg font-bold text-blue-600">138</span>
                </div>
              </div>
              <p className="text-xs text-gray-500">
                Interval de încredere: 89% (pe baza modelului ARIMA)
              </p>
            </div>

            {/* Forecast 2: Deadline Risk */}
            <div className="border-2 border-gray-200 rounded-lg p-5">
              <h3 className="font-bold text-gray-900 mb-3">
                ⚠️ Risc termene ratate Q1 2026
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Model predictiv pe baza sezonalității și ai performance-ului:
              </p>
              <div className="bg-yellow-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-gray-700">
                    Risc estimat:
                  </span>
                  <span className="text-xl font-bold text-orange-600">12%</span>
                </div>
                <div className="w-full bg-yellow-200 rounded-full h-2">
                  <div className="bg-orange-500 h-2 rounded-full" style={{ width: "12%" }}></div>
                </div>
                <p className="text-xs text-gray-600 mt-3">
                  Estimare: 2-3 documente ar putea rata deadline în Q1. Cu
                  măsuri preventive (reminder, delegare), risc scade la 5%.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Recommendations Section */}
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <CogIcon className="w-6 h-6 text-emerald-600" />
            Recomandări Acțiuni
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4 border-l-4 border-emerald-500">
              <h4 className="font-semibold text-gray-900 mb-2">
                Pentru Q4: Deschide &ldquo;War Room&rdquo;
              </h4>
              <p className="text-sm text-gray-600">
                Având în vedere spike-ul de termene, deschide sesiuni lunare de
                planificare în septembrie pentru a preveni 60% din termenele
                ratate.
              </p>
            </div>

            <div className="bg-white rounded-lg p-4 border-l-4 border-blue-500">
              <h4 className="font-semibold text-gray-900 mb-2">
                Echipa: Mentor pentru Andrei P.
              </h4>
              <p className="text-sm text-gray-600">
                Andrei are cel mai lent timp de procesare. Oferă mentoring de la
                Ion T. pentru a ajunge la 2.5 ore/document.
              </p>
            </div>

            <div className="bg-white rounded-lg p-4 border-l-4 border-purple-500">
              <h4 className="font-semibold text-gray-900 mb-2">
                Analiza Spike-ului Urgent
              </h4>
              <p className="text-sm text-gray-600">
                Investigați de ce 34 documente urgent în ultima săptămână. Sunt
                din client nou, litigație, sau procesare greșită?
              </p>
            </div>

            <div className="bg-white rounded-lg p-4 border-l-4 border-orange-500">
              <h4 className="font-semibold text-gray-900 mb-2">
                Automatizare pentru Contracte
              </h4>
              <p className="text-sm text-gray-600">
                Contractele sunt 65% din volum. Implementează template-uri și
                auto-tagging pentru a reduce timp de 40%.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
