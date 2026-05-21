import Link from 'next/link'
import { ArrowRight, Wand2, History, TrendingUp, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { TEMPLATES } from '@/types'

export default function DashboardPage() {
  const creditsUsed = 2
  const creditsLimit: number = 5
  const plan = 'free'

  const recentTemplates = TEMPLATES.slice(0, 4)

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">Tableau de bord</h1>
        <p className="text-slate-500">Bienvenue sur Plume. Que souhaitez-vous créer aujourd&apos;hui ?</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-slate-500">Générations ce mois</span>
              <div className="h-8 w-8 rounded-lg bg-indigo-50 flex items-center justify-center">
                <Zap className="h-4 w-4 text-indigo-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-slate-900 mb-2">{creditsUsed}</div>
            {creditsLimit !== -1 && (
              <>
                <Progress value={Math.round((creditsUsed / creditsLimit) * 100)} className="mb-1.5" />
                <p className="text-xs text-slate-400">{creditsLimit - creditsUsed} restantes sur {creditsLimit}</p>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-slate-500">Templates utilisés</span>
              <div className="h-8 w-8 rounded-lg bg-violet-50 flex items-center justify-center">
                <Wand2 className="h-4 w-4 text-violet-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-slate-900">8</div>
            <p className="text-xs text-slate-400 mt-1">disponibles dans votre plan</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-slate-500">Plan actuel</span>
              <div className="h-8 w-8 rounded-lg bg-amber-50 flex items-center justify-center">
                <TrendingUp className="h-4 w-4 text-amber-600" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={plan === 'free' ? 'secondary' : 'default'} className="capitalize text-sm px-3 py-1">
                {plan === 'free' ? 'Gratuit' : plan}
              </Badge>
            </div>
            {plan === 'free' && (
              <Link href="/dashboard/settings">
                <p className="text-xs text-indigo-600 mt-2 hover:underline cursor-pointer">Passer au Pro →</p>
              </Link>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Upgrade banner (free plan) */}
      {plan === 'free' && creditsUsed >= creditsLimit - 1 && (
        <div className="mb-8 rounded-xl bg-gradient-to-r from-indigo-50 to-violet-50 border border-indigo-100 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-semibold text-slate-900 mb-1">Vous approchez de votre limite</h3>
            <p className="text-sm text-slate-500">Il vous reste {creditsLimit - creditsUsed} génération(s) ce mois. Passez au plan Starter pour 100 générations/mois.</p>
          </div>
          <Link href="/dashboard/settings">
            <Button variant="gradient" size="sm" className="flex-shrink-0">
              Passer à Starter — 19€/mois <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      )}

      {/* Quick generate */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900">Générer un texte</h2>
          <Link href="/dashboard/generate">
            <Button variant="ghost" size="sm" className="text-indigo-600">
              Tous les templates <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {recentTemplates.map((template) => (
            <Link key={template.id} href={`/dashboard/generate?template=${template.id}`}>
              <div className="p-4 rounded-xl bg-white border border-slate-200 hover:border-indigo-200 hover:shadow-md transition-all duration-200 cursor-pointer group text-center">
                <div className="text-2xl mb-2">{template.icon}</div>
                <div className="text-sm font-medium text-slate-900 group-hover:text-indigo-700 transition-colors">{template.name}</div>
                <div className="text-xs text-slate-400 mt-0.5 hidden sm:block">{template.category}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Tips */}
      <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-0 text-white">
        <CardHeader className="pb-3">
          <CardTitle className="text-white text-base flex items-center gap-2">
            <Zap className="h-4 w-4 text-amber-400" />
            Conseil pro
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-slate-300 text-sm leading-relaxed">
            Pour de meilleurs résultats sur LinkedIn, donnez le maximum de contexte dans le champ &quot;Sujet du post&quot;.
            Plus vous êtes précis (chiffres, anecdotes, résultats), plus le texte généré sera authentique et engageant.
          </p>
          <Link href="/dashboard/generate?template=linkedin-post">
            <Button variant="ghost" size="sm" className="mt-3 text-indigo-300 hover:text-white hover:bg-white/10 px-0">
              Essayer maintenant <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </CardContent>
      </Card>

      {/* Recent activity placeholder */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900">Activité récente</h2>
          <Link href="/dashboard/history">
            <Button variant="ghost" size="sm" className="text-indigo-600">
              Voir tout <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white divide-y divide-slate-100">
          <div className="p-6 text-center">
            <History className="h-10 w-10 text-slate-200 mx-auto mb-3" />
            <p className="text-slate-500 text-sm">Aucune génération récente</p>
            <Link href="/dashboard/generate">
              <Button variant="outline" size="sm" className="mt-3">
                Créer votre premier texte
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
