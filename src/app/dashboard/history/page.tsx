'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { Copy, Search, Filter, History, Check, ExternalLink } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { TEMPLATES } from '@/types'
import { formatDate, truncate } from '@/lib/utils'

const MOCK_GENERATIONS = [
  {
    id: '1',
    template_id: 'linkedin-post',
    template_name: 'Post LinkedIn',
    input_data: { topic: 'Mon retour d\'expérience sur 3 ans de freelance', audience: 'Entrepreneurs et freelances' },
    output: 'Après 3 ans de freelance, voici ce que j\'aurais voulu savoir au départ...\n\nLe freelance, c\'est une montagne russe. Des mois à 8 000€, d\'autres à 0€. Et pourtant, je ne reviendrais en arrière pour rien au monde.\n\nVoici les 3 leçons qui ont tout changé pour moi :\n\n1️⃣ Ton tarif jour ne doit pas être "le marché". Il doit être ce dont tu as besoin pour vivre + 30% de marge.\n\n2️⃣ Un client qui négocie ton tarif avant même de travailler avec toi... va te faire du mal. Partez vite.\n\n3️⃣ La spécialisation rapporte 2x plus que la généralisation. Soyez reconnu pour UNE chose.\n\nQuelle est la leçon la plus dure que vous avez apprise en freelance ?\n\n#freelance #entrepreneuriat #indépendant',
    tokens_used: 312,
    created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    template_id: 'email-marketing',
    template_name: 'Email Marketing',
    input_data: { product: 'Formation SEO avancé', offer: '-40% pendant 72h' },
    output: 'Objet A : ⚡ -40% sur la formation SEO — offre expire dans 72h\nObjet B : Votre trafic organique peut doubler. Voici comment (et -40% ce week-end)\n\nSalut [Prénom],\n\nJe vais être direct : si tu lis encore cet email, c\'est que tu veux des résultats SEO. Alors voilà la bonne nouvelle...\n\nPour la 1ère fois depuis 2 ans, je propose -40% sur ma formation SEO avancé.\n\n72h. Pas une minute de plus.\n\nCe que tu vas apprendre :\n→ Auditer n\'importe quel site en 30 min\n→ Trouver des mots-clés que tes concurrents ignorent\n→ Construire des liens sans se faire pénaliser\n\nPrix normal : 497€ — Prix ce week-end : 298€\n\n[CTA] Je veux ma place →\n\nÀ très vite,\nXavier',
    tokens_used: 287,
    created_at: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
  },
]

export default function HistoryPage() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<string>('all')
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const generations = MOCK_GENERATIONS

  const filtered = generations.filter((g) => {
    const matchSearch = search === '' ||
      g.template_name.toLowerCase().includes(search.toLowerCase()) ||
      g.output.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'all' || g.template_id === filter
    return matchSearch && matchFilter
  })

  async function handleCopy(id: string, text: string) {
    await navigator.clipboard.writeText(text)
    setCopiedId(id)
    toast.success('Texte copié !')
    setTimeout(() => setCopiedId(null), 2000)
  }

  const getTemplateIcon = (templateId: string) => {
    return TEMPLATES.find((t) => t.id === templateId)?.icon || '📝'
  }

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">Historique</h1>
        <p className="text-slate-500">Retrouvez tous vos textes générés. {generations.length} génération(s) au total.</p>
      </div>

      {/* Search + Filter */}
      <div className="flex gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Rechercher dans vos générations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-slate-400" />
          <select
            className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">Tous les templates</option>
            {TEMPLATES.map((t) => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Generations list */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-slate-200">
          <History className="h-12 w-12 text-slate-200 mx-auto mb-4" />
          <h3 className="font-medium text-slate-900 mb-2">
            {search || filter !== 'all' ? 'Aucun résultat trouvé' : 'Aucune génération pour l\'instant'}
          </h3>
          <p className="text-slate-500 text-sm mb-6">
            {search || filter !== 'all'
              ? 'Essayez avec d\'autres termes de recherche'
              : 'Créez votre premier texte pour le voir apparaître ici'}
          </p>
          <Link href="/dashboard/generate">
            <Button variant="gradient" size="sm">Générer mon premier texte</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((gen) => (
            <div key={gen.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-indigo-200 transition-colors">
              {/* Card header */}
              <div className="flex items-center justify-between px-5 py-3 border-b border-slate-100 bg-slate-50">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{getTemplateIcon(gen.template_id)}</span>
                  <Badge variant="secondary" className="text-xs">{gen.template_name}</Badge>
                  <span className="text-xs text-slate-400">{formatDate(gen.created_at)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">{gen.tokens_used} tokens</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleCopy(gen.id, gen.output)}
                    className="h-7 px-2"
                  >
                    {copiedId === gen.id
                      ? <Check className="h-3.5 w-3.5 text-emerald-500" />
                      : <Copy className="h-3.5 w-3.5" />
                    }
                  </Button>
                  <Link href={`/dashboard/generate?template=${gen.template_id}`}>
                    <Button variant="ghost" size="sm" className="h-7 px-2" title="Régénérer avec ce template">
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Input summary */}
              <div className="px-5 py-2 border-b border-slate-50 bg-slate-50/50">
                <div className="flex flex-wrap gap-2">
                  {Object.entries(gen.input_data).slice(0, 2).map(([key, value]) => (
                    <span key={key} className="text-xs text-slate-500">
                      <span className="font-medium capitalize">{key.replace(/_/g, ' ')} :</span> {truncate(value, 50)}
                    </span>
                  ))}
                </div>
              </div>

              {/* Output preview */}
              <div className="px-5 py-4">
                <p className="text-sm text-slate-700 leading-relaxed line-clamp-4 whitespace-pre-wrap">
                  {gen.output}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
