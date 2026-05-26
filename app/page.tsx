'use client'

import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useRouter } from 'next/navigation'

export default function Home() {
  const [form, setForm] = useState({
    nom: '',
    description: '',
    technologies: '',
    langue: 'Français'
  })
  const [readme, setReadme] = useState('')
  const [loading, setLoading] = useState(false)
  const [user, setUser] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) {
        router.push('/login')
      } else {
        setUser(data.user)
      }
    })
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  const handleSubmit = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      const data = await res.json()
      setReadme(data.readme)
    } catch (error) {
      alert('Erreur lors de la génération, réessaie !')
    } finally {
      setLoading(false)
    }
  }

  if (!user) return (
    <main className="min-h-screen bg-gray-950 flex items-center justify-center">
      <p className="text-white">Chargement...</p>
    </main>
  )

  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-bold">README Generator</h1>
            <p className="text-gray-400 mt-1">Connecté : {user.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="text-sm bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg transition"
          >
            Déconnexion
          </button>
        </div>

        {/* Formulaire */}
        <div className="bg-gray-900 rounded-2xl p-6 flex flex-col gap-4">
          
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Nom du projet</label>
            <input
              className="w-full bg-gray-800 rounded-lg px-4 py-2 text-white outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Ex: my-awesome-app"
              value={form.nom}
              onChange={e => setForm({...form, nom: e.target.value})}
            />
          </div>

          <div>
            <label className="text-sm text-gray-400 mb-1 block">Description</label>
            <textarea
              className="w-full bg-gray-800 rounded-lg px-4 py-2 text-white outline-none focus:ring-2 focus:ring-purple-500 h-28 resize-none"
              placeholder="Décris ce que fait ton projet..."
              value={form.description}
              onChange={e => setForm({...form, description: e.target.value})}
            />
          </div>

          <div>
            <label className="text-sm text-gray-400 mb-1 block">Technologies utilisées</label>
            <input
              className="w-full bg-gray-800 rounded-lg px-4 py-2 text-white outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Ex: React, Node.js, PostgreSQL"
              value={form.technologies}
              onChange={e => setForm({...form, technologies: e.target.value})}
            />
          </div>

          <div>
            <label className="text-sm text-gray-400 mb-1 block">Langue du README</label>
            <select
              className="w-full bg-gray-800 rounded-lg px-4 py-2 text-white outline-none focus:ring-2 focus:ring-purple-500"
              value={form.langue}
              onChange={e => setForm({...form, langue: e.target.value})}
            >
              <option>Français</option>
              <option>English</option>
              <option>Arabe</option>
            </select>
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading || !form.nom || !form.description}
            className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg py-3 font-semibold transition"
          >
            {loading ? 'Génération en cours...' : '✨ Générer le README'}
          </button>

        </div>

        {/* Résultat */}
        {readme && (
          <div className="mt-6 bg-gray-900 rounded-2xl p-6">
            <div className="flex justify-between items-center mb-3">
              <h2 className="font-semibold text-lg">Ton README</h2>
              <button
                onClick={() => navigator.clipboard.writeText(readme)}
                className="text-sm bg-gray-800 hover:bg-gray-700 px-3 py-1 rounded-lg transition"
              >
                📋 Copier
              </button>
            </div>
            <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono">{readme}</pre>
          </div>
        )}

      </div>
    </main>
  )
}