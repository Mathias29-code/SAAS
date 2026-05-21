'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { Check, CreditCard, Zap, Shield, ArrowRight, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Progress } from '@/components/ui/progress'
import { PLANS, Plan } from '@/types'

type PricingPlanConfig = { key: Plan; highlight: boolean; badge: string | null; features: string[] }
const pricingPlans: PricingPlanConfig[] = [
  {
    key: 'free',
    highlight: false,
    badge: null,
    features: ['5 générations / mois', '8 templates', 'Historique 7 jours'],
  },
  {
    key: 'starter',
    highlight: false,
    badge: null,
    features: ['100 générations / mois', '8 templates', 'Historique illimité', 'Support prioritaire'],
  },
  {
    key: 'pro',
    highlight: true,
    badge: 'Plus populaire',
    features: ['Générations illimitées', '8 templates', 'Historique illimité', 'Support chat', 'Early access'],
  },
  {
    key: 'agency',
    highlight: false,
    badge: null,
    features: ['Générations illimitées', '5 utilisateurs', 'Historique illimité', 'Support dédié', 'Facturation pro'],
  },
]

export default function SettingsPage() {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null)
  const [loadingPortal, setLoadingPortal] = useState(false)

  const currentPlan = 'free'
  const creditsUsed = 2
  const creditsLimit: number = 5
  const userEmail = 'utilisateur@exemple.fr'
  const hasSubscription = false

  async function handleUpgrade(priceId: string, planKey: string) {
    if (!priceId) {
      toast.error('Plan non disponible pour le moment. Revenez bientôt !')
      return
    }

    setLoadingPlan(planKey)
    try {
      const response = await fetch('/api/billing/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId }),
      })

      const data = await response.json()

      if (!response.ok) {
        toast.error(data.error || 'Erreur lors du paiement')
        return
      }

      if (data.url) {
        window.location.href = data.url
      }
    } catch {
      toast.error('Erreur de connexion')
    } finally {
      setLoadingPlan(null)
    }
  }

  async function handleManageBilling() {
    setLoadingPortal(true)
    try {
      const response = await fetch('/api/billing/portal', { method: 'POST' })
      const data = await response.json()

      if (data.url) {
        window.location.href = data.url
      } else {
        toast.error(data.error || 'Impossible d\'accéder au portail de facturation')
      }
    } catch {
      toast.error('Erreur de connexion')
    } finally {
      setLoadingPortal(false)
    }
  }

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">Paramètres</h1>
        <p className="text-slate-500">Gérez votre compte et votre abonnement</p>
      </div>

      {/* Current plan summary */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-semibold text-slate-900">Plan {PLANS[currentPlan].name}</h2>
                  <Badge variant={currentPlan === 'free' ? 'secondary' : 'default'}>Actif</Badge>
                </div>
                <p className="text-sm text-slate-500">{userEmail}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-slate-900">
                {PLANS[currentPlan].price}€<span className="text-sm font-normal text-slate-500">/mois</span>
              </div>
            </div>
          </div>

          {creditsLimit !== -1 && (
            <div className="mt-6 pt-6 border-t border-slate-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-600">Générations utilisées ce mois</span>
                <span className="text-sm font-medium text-slate-900">{creditsUsed} / {creditsLimit}</span>
              </div>
              <Progress value={Math.round((creditsUsed / creditsLimit) * 100)} />
              <p className="text-xs text-slate-400 mt-1.5">
                Remise à zéro le 1er de chaque mois
              </p>
            </div>
          )}

          {hasSubscription && (
            <div className="mt-4">
              <Button variant="outline" size="sm" onClick={handleManageBilling} loading={loadingPortal}>
                <ExternalLink className="h-4 w-4" />
                Gérer mon abonnement (Stripe)
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Upgrade plans */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-slate-900 mb-1">Changer de plan</h2>
        <p className="text-slate-500 text-sm mb-6">Résiliez ou modifiez à tout moment. Sans engagement.</p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pricingPlans.map((plan) => {
            const planData = PLANS[plan.key]
            const isCurrent = currentPlan === plan.key

            return (
              <div
                key={plan.key}
                className={`relative rounded-xl border-2 p-5 bg-white flex flex-col ${
                  plan.highlight ? 'border-indigo-500 shadow-lg shadow-indigo-100' : 'border-slate-200'
                } ${isCurrent ? 'opacity-80' : ''}`}
              >
                {plan.badge && (
                  <Badge variant="gradient" className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs whitespace-nowrap">
                    {plan.badge}
                  </Badge>
                )}
                {isCurrent && (
                  <Badge variant="success" className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs whitespace-nowrap">
                    Plan actuel
                  </Badge>
                )}

                <div className="mb-3">
                  <h3 className="font-bold text-slate-900">{planData.name}</h3>
                  <div className="mt-1">
                    <span className="text-2xl font-bold text-slate-900">{planData.price}€</span>
                    {planData.price > 0 && <span className="text-slate-500 text-sm">/mois</span>}
                  </div>
                </div>

                <ul className="space-y-1.5 mb-4 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-1.5 text-xs text-slate-600">
                      <Check className="h-3.5 w-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  variant={plan.highlight ? 'gradient' : 'outline'}
                  size="sm"
                  className="w-full"
                  disabled={isCurrent || plan.key === 'free'}
                  loading={loadingPlan === plan.key}
                  onClick={() => !isCurrent && plan.key !== 'free' && handleUpgrade(planData.priceId, plan.key)}
                >
                  {isCurrent ? 'Plan actuel' : plan.key === 'free' ? 'Gratuit' : `Passer à ${planData.name}`}
                  {!isCurrent && plan.key !== 'free' && <ArrowRight className="h-3.5 w-3.5" />}
                </Button>
              </div>
            )
          })}
        </div>
      </div>

      <Separator className="my-8" />

      {/* Account section */}
      <div className="space-y-6">
        <h2 className="text-lg font-semibold text-slate-900">Compte</h2>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Shield className="h-4 w-4 text-indigo-600" />
              Sécurité
            </CardTitle>
            <CardDescription>Gérez votre mot de passe et la sécurité de votre compte</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <Button variant="outline" size="sm">
              Changer le mot de passe
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <CreditCard className="h-4 w-4 text-indigo-600" />
              Facturation
            </CardTitle>
            <CardDescription>Historique de paiements et factures</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            {hasSubscription ? (
              <Button variant="outline" size="sm" onClick={handleManageBilling} loading={loadingPortal}>
                <ExternalLink className="h-4 w-4" />
                Accéder au portail Stripe
              </Button>
            ) : (
              <p className="text-sm text-slate-500">Aucun abonnement payant actif.</p>
            )}
          </CardContent>
        </Card>

        <Card className="border-red-100">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-red-700">Zone de danger</CardTitle>
            <CardDescription>Actions irréversibles</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <Button variant="destructive" size="sm">
              Supprimer mon compte
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
