import { useState } from 'react'
import { Rocket, Heart, Zap } from 'lucide-react'
import AIInsightPlatform from './AIInsightPlatform'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="w-screen h-screen overflow-hidden">
      <AIInsightPlatform />
    </div>
    // <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white flex flex-col items-center justify-center gap-8 p-8">
    //   <div className="flex items-center gap-3">
    //     <Rocket className="w-12 h-12 text-violet-400" />
    //     <h1 className="text-5xl font-bold tracking-tight">Info Insight</h1>
    //   </div>
    //   <p className="text-slate-400 text-lg">
    //     React + Tailwind CSS + Lucide React
    //   </p>
    //   <button
    //     type="button"
    //     className="flex items-center gap-2 px-6 py-3 bg-violet-600 hover:bg-violet-500 rounded-lg font-medium transition-colors cursor-pointer"
    //     onClick={() => setCount((c) => c + 1)}
    //   >
    //     <Zap className="w-5 h-5" />
    //     Count is {count}
    //   </button>
    //   <p className="text-slate-500 text-sm flex items-center gap-1">
    //     Made with <Heart className="w-4 h-4 text-red-400 fill-red-400" /> using Vite
    //   </p>
    // </div>
  )
}

export default App
