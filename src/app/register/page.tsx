'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'sonner'
import { Eye, EyeOff, ArrowLeft, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { createClient } from '@/lib/supabase/client'
import { Suspense } from 'react'

function RegisterForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const plan = searchParams.get('plan') || 'free'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault()

    if (password.length < 8) {
      toast.error('Le mot de passe doit contenir au moins 8 caractères')
      return
    }

    setLoading(true)

    try {
      const supabase = createClient()
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName, plan },
          emailRedirectTo: `${window.location.origin}/api/auth/callback`,
        },
      })

      if (error) {
        toast.error(error.message)
        return
      }

      setSuccess(true)
    } catch {
      toast.error('Une erreur est survenue')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="text-center">
        <div className="h-16 w-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
          <Check className="h-8 w-8 text-emerald-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Vérifiez votre email !</h2>
        <p className="text-slate-500 mb-6">
          Nous vous avons envoyé un lien de confirmation à <strong>{email}</strong>.
          Cliquez dessus pour activer votre compte.
        </p>
        <Link href="/login">
          <Button variant="outline" className="w-full">Aller à la connexion</Button>
        </Link>
      </div>
    )
  }

  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Créer votre compte</h1>
        <p className="text-slate-500">
          {plan !== 'free' ? `Plan ${plan.charAt(0).toUpperCase() + plan.slice(1)} sélectionné — ` : ''}
          5 générations gratuites pour commencer
        </p>
      </div>

      <form onSubmit={handleRegister} className="space-y-5">
        <div className="space-y-1.5">
          <Label htmlFor="name">Nom complet</Label>
          <Input
            id="name"
            type="text"
            placeholder="Jean Dupont"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="email">Email professionnel</Label>
          <Input
            id="email"
            type="email"
            placeholder="jean@exemple.fr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="password">Mot de passe</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="8 caractères minimum"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <Button type="submit" className="w-full" variant="gradient" size="lg" loading={loading}>
          Créer mon compte gratuitement
        </Button>
      </form>

      <p className="text-xs text-slate-400 text-center mt-4">
        En créant un compte, vous acceptez nos{' '}
        <a href="#" className="underline hover:text-slate-600">CGU</a> et notre{' '}
        <a href="#" className="underline hover:text-slate-600">politique de confidentialité</a>.
      </p>

      <p className="text-center text-sm text-slate-500 mt-6">
        Déjà un compte ?{' '}
        <Link href="/login" className="text-indigo-600 font-medium hover:underline">
          Se connecter
        </Link>
      </p>
    </>
  )
}

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700 p-12 flex-col justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-lg bg-white/20 backdrop-blur flex items-center justify-center">
            <span className="text-white font-bold">P</span>
          </div>
          <span className="text-white font-bold text-xl">Plume</span>
        </Link>

        <div className="space-y-6">
          <h2 className="text-white text-3xl font-bold leading-tight">
            Rejoignez 2 400+ professionnels qui écrivent 10x plus vite
          </h2>
          <ul className="space-y-3">
            {[
              '5 générations gratuites, sans carte bancaire',
              'Textes 100% en français natif',
              '8 templates marketing professionnels',
              'Résultats en moins de 10 secondes',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-indigo-100">
                <div className="h-5 w-5 rounded-full bg-emerald-400/30 flex items-center justify-center flex-shrink-0">
                  <Check className="h-3 w-3 text-emerald-300" />
                </div>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="text-indigo-300 text-sm">
          Conforme RGPD · Données hébergées en Europe · Annulation à tout moment
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Link href="/" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700 mb-8 transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Retour à l&apos;accueil
          </Link>
          <Suspense>
            <RegisterForm />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
