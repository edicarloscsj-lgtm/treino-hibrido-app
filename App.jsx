import React, { useState } from 'react'
import { Activity, Dumbbell, Heart } from 'lucide-react'

function App() {
  const [activeTab, setActiveTab] = useState('workout')

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Header */}
      <header className="bg-zinc-900 p-4 border-b border-zinc-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="text-green-500" />
            <h1 className="text-xl font-bold">Treino Híbrido</h1>
          </div>
          <div className="w-8 h-8 bg-zinc-800 rounded-full flex items-center justify-center">
            EC
          </div>
        </div>
        <p className="text-zinc-500 text-sm mt-1">Protocolo 7 Dias</p>
      </header>

      {/* Main Content */}
      <main className="p-4">
        {activeTab === 'workout' ? (
          <div className="space-y-4">
            <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
              <h2 className="text-2xl font-bold mb-2">Treino A: Inferiores</h2>
              <p className="text-zinc-400">Força e Hipertrofia</p>
            </div>
            
            <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800">
              <h3 className="font-bold mb-2">Agachamento Peso do Corpo</h3>
              <div className="flex justify-between items-center">
                <span className="text-green-400">4 x 15</span>
                <button className="bg-green-500 text-zinc-900 px-4 py-2 rounded-lg font-bold">
                  Iniciar Timer
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
            <h2 className="text-2xl font-bold mb-4">Calculadora Cardíaca</h2>
            <p className="text-zinc-400">Em construção...</p>
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-zinc-900 border-t border-zinc-800 p-4">
        <div className="flex justify-around">
          <button 
            onClick={() => setActiveTab('workout')}
            className={`flex flex-col items-center ${activeTab === 'workout' ? 'text-green-400' : 'text-zinc-500'}`}
          >
            <Dumbbell />
            <span className="text-sm">Treino</span>
          </button>
          <button 
            onClick={() => setActiveTab('calc')}
            className={`flex flex-col items-center ${activeTab === 'calc' ? 'text-green-400' : 'text-zinc-500'}`}
          >
            <Heart />
            <span className="text-sm">Zonas</span>
          </button>
        </div>
      </nav>
    </div>
  )
}

export default App