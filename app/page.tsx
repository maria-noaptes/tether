import {
  DocumentIcon,
  ChatBubbleIcon,
  LinkIcon,
  DatabaseIcon,
} from "@/components/Icons";

export default function Home() {
  return (
    <div className="h-full">
      {/* Smart Search Bar */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="max-w-4xl mx-auto">
          <input
            type="text"
            placeholder="Caută un document sau întreabă ceva... (ex: 'Factura de la Enel din decembrie')"
            className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:outline-none shadow-sm"
          />
        </div>
      </div>

      {/* Main Dashboard Content */}
      <div className="p-8 max-w-7xl mx-auto">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Bine ai venit în Tether
          </h1>
          <p className="text-lg text-gray-600">
            Ancora ta digitală pentru documente și colaborare
          </p>
        </div>

        {/* Three Main Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* În Atenția Ta */}
          <div className="bg-white rounded-xl shadow-md p-6 border-t-4 border-red-500">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">În Atenția Ta</h2>
              <span className="bg-red-100 text-red-700 text-xs font-bold px-3 py-1 rounded-full">
                3 noi
              </span>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition cursor-pointer">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-sm text-gray-900">
                      Decizie ANAF
                    </p>
                    <p className="text-xs text-gray-600 mt-1">
                      Portal SPV (Auto)
                    </p>
                  </div>
                  <span className="text-xs text-red-600 font-semibold">
                    Nou
                  </span>
                </div>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition cursor-pointer">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-sm text-gray-900">
                      Citație Dosar 44/2026
                    </p>
                    <p className="text-xs text-gray-600 mt-1">
                      Portal Instanțe
                    </p>
                  </div>
                  <span className="text-xs text-red-600 font-semibold">
                    Nou
                  </span>
                </div>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition cursor-pointer">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-sm text-gray-900">
                      Contract Închiriere
                    </p>
                    <p className="text-xs text-gray-600 mt-1">Scanat manual</p>
                  </div>
                  <span className="text-xs text-orange-600 font-semibold">
                    Verifică
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Termene Apropiate */}
          <div className="bg-white rounded-xl shadow-md p-6 border-t-4 border-amber-500">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">
                Termene Apropiate
              </h2>
              <span className="bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-full">
                5 termene
              </span>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-red-50 rounded-lg border-l-4 border-red-500">
                <p className="font-semibold text-sm text-gray-900">Mâine</p>
                <p className="text-xs text-gray-700 mt-1">
                  Termen limită depunere întâmpinare
                </p>
                <p className="text-xs text-gray-500 mt-1">Dosar Popescu</p>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg border-l-4 border-orange-400">
                <p className="font-semibold text-sm text-gray-900">
                  25 Ianuarie
                </p>
                <p className="text-xs text-gray-700 mt-1">
                  Scadență plată ANAF
                </p>
                <p className="text-xs text-gray-500 mt-1">450 RON</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg border-l-4 border-gray-300">
                <p className="font-semibold text-sm text-gray-900">
                  14 Februarie
                </p>
                <p className="text-xs text-gray-700 mt-1">
                  Termen dosar 44/2026
                </p>
                <p className="text-xs text-gray-500 mt-1">Pregătiți probele</p>
              </div>
            </div>
          </div>

          {/* Activitate Recentă */}
          <div className="bg-white rounded-xl shadow-md p-6 border-t-4 border-emerald-500">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">
                Activitate Recentă
              </h2>
              <span className="text-xs text-gray-500">Ultima oră</span>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 text-emerald-600">
                  <DocumentIcon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm text-gray-900 font-medium">
                    Document ancorat
                  </p>
                  <p className="text-xs text-gray-600">
                    Factură Orange - arhivat automat
                  </p>
                  <p className="text-xs text-gray-400 mt-1">Acum 15 minute</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 text-blue-600">
                  <ChatBubbleIcon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm text-gray-900 font-medium">
                    Conversație nouă
                  </p>
                  <p className="text-xs text-gray-600">
                    Coleg a comentat pe Contract Popescu
                  </p>
                  <p className="text-xs text-gray-400 mt-1">Acum 32 minute</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 text-purple-600">
                  <LinkIcon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm text-gray-900 font-medium">
                    Portal conectat
                  </p>
                  <p className="text-xs text-gray-600">
                    2 documente noi de la ANAF
                  </p>
                  <p className="text-xs text-gray-400 mt-1">Acum 1 oră</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-3xl font-bold text-emerald-600">247</div>
            <div className="text-sm text-gray-600 mt-1">Documente Ancorate</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-3xl font-bold text-blue-600">18</div>
            <div className="text-sm text-gray-600 mt-1">Conversații Active</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-3xl font-bold text-amber-600">5</div>
            <div className="text-sm text-gray-600 mt-1">Termene Apropiate</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-3xl font-bold text-purple-600">3</div>
            <div className="text-sm text-gray-600 mt-1">Portale Conectate</div>
          </div>
        </div>

        {/* Workflow Overview */}
        <div className="mt-8 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl shadow-lg p-8 text-white">
          <h2 className="text-2xl font-bold mb-6">The Tether Path</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl">🚪</span>
              </div>
              <h3 className="font-bold text-lg mb-2">1. THE INTAKE</h3>
              <p className="text-sm text-emerald-50">
                Documentele intră prin scanare AI sau conectori automați. Datele
                sunt extrase instant.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl">🗄️</span>
              </div>
              <h3 className="font-bold text-lg mb-2">2. THE ARCHIVE</h3>
              <p className="text-sm text-emerald-50">
                Catalogare automată 80%. Documente ancorate de categorii,
                căutare umană.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl">💭</span>
              </div>
              <h3 className="font-bold text-lg mb-2">3. THE DEBATE</h3>
              <p className="text-sm text-emerald-50">
                Documentul devine partener de dialog. Întreabă, comentează,
                decizi împreună.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
