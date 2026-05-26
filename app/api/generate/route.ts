import Groq from 'groq-sdk'
import { NextRequest, NextResponse } from 'next/server'

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY
})

export async function POST(req: NextRequest) {
  const { nom, description, technologies, langue } = await req.json()

  const message = await client.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    max_tokens: 2048,
    messages: [
      {
        role: 'user',
        content: `Génère un README.md professionnel et complet en ${langue} pour ce projet :
        
Nom : ${nom}
Description : ${description}
Technologies : ${technologies}

Inclus obligatoirement : titre avec badges, description, prérequis, installation, utilisation, contribution, licence.
Retourne uniquement le contenu markdown, rien d'autre.`
      }
    ]
  })

  const readme = message.choices[0].message.content

  return NextResponse.json({ readme })
}