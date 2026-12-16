
import { useEffect, useState } from 'react'
import api from './services/api'

function App() {
  const [backend, setBackend] = useState('CHECKING')
  const [database, setDatabase] = useState('CHECKING')

  useEffect(() => {
    api.get('/health')
      .then(res => setBackend(res.data.status))
      .catch(() => setBackend('ERROR'))

    api.get('/health/database')
      .then(res => setDatabase(res.data.status))
      .catch(() => setDatabase('ERROR'))
  }, [])

  const systems = [
    { name: 'Frontend', status: 'RUNNING' },
    { name: 'Backend', status: backend },
    { name: 'Database', status: database },
  ]

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
      <div className="w-full max-w-lg p-8">

        <h1 className="text-6xl font-bold text-blue-500 text-center">
          TechNova
        </h1>

        <p className="text-slate-400 text-center mt-3 mb-10">
          Full-stack System Status
        </p>

        {systems.map(system => (
          <div
            key={system.name}
            className="flex items-center justify-between bg-slate-900 rounded-xl p-5 mb-4"
          >
            <span>{system.name}</span>

            <span className={
              system.status === 'ERROR'
                ? 'text-red-400'
                : system.status === 'CHECKING'
                ? 'text-yellow-400'
                : 'text-green-400'
            }>
              {system.status}
            </span>
          </div>
        ))}

        <p className="text-center text-slate-500 mt-8">
          TechNova • Version 0.0.1
        </p>

      </div>
    </div>
  )
}

export default App
