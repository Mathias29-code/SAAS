import Link from 'next/link'
import { ArrowRight, Check, Zap, FileText, Users, Star, TrendingUp, Clock, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const features = [
  {
    icon: <Globe className="h-5 w-5 text-indigo-600" />,
    title: 'Français natif, pas traduit',
    description: 'Contrairement à Jasper ou Copy.ai, Plume est conçu pour le marché français. Chaque texte est culturellement adapté.',
  },
  {
    icon: <Zap className="h-5 w-5 text-violet-600" />,
    title: 'Résultats en 10 secondes',
    description: 'Arrêtez de passer des heures sur vos textes. En quelques clics, obtenez un contenu professionnel prêt à l\'emploi.',
  },
  {
    icon: <FileText className="h-5 w-5 text-indigo-600" />,
    title: '8 templates pro inclus',
    description: 'LinkedIn, email marketing, publicités Meta, fiches produits, articles de blog, bios, emails de prospection et slogans.',
  },
  {
    icon: <TrendingUp className="h-5 w-5 text-violet-600" />,
    title: 'Optimisé pour convertir',
    description: 'Chaque template est entraîné sur des milliers de textes à hauts taux de conversion du marché français.',
  },
  {
    icon: <Clock className="h-5 w-5 text-indigo-600" />,
    title: 'Historique complet',
    description: 'Retrouvez toutes vos générations passées, copiez-les en un clic, et construisez une bibliothèque de contenus.',
  },
  {
    icon: <Users className="h-5 w-5 text-violet-600" />,
    title: 'Pour freelances & agences',
    description: 'Du solo entrepreneur à l\'agence de 5 personnes, un plan adapté à chaque besoin avec des volumes flexibles.',
  },
]

const templates = [
  { icon: '💼', name: 'Post LinkedIn', desc: 'Engagez votre audience pro' },
  { icon: '📧', name: 'Email Marketing', desc: "Taux d'ouverture record" },
  { icon: '📱', name: 'Pub Facebook/Insta', desc: 'Accroches qui convertissent' },
  { icon: '🛍️', name: 'Description Produit', desc: 'Fiches qui vendent' },
  { icon: '✍️', name: 'Article de Blog', desc: 'Introductions accrocheuses' },
  { icon: '👤', name: 'Bio Pro', desc: 'Présentez-vous parfaitement' },
  { icon: '🎯', name: 'Cold Email', desc: 'Obtenez des RDV' },
  { icon: '⚡', name: 'Slogan / Tagline', desc: 'Mémorable et impactant' },
]

const testimonials = [
  {
    quote: "Plume m'a fait gagner 3h par semaine sur mes posts LinkedIn. En 2 mois j'ai multiplié mes vues par 4.",
    name: 'Sophie M.',
    role: 'Consultante RH indépendante',
    avatar: 'SM',
  },
  {
    quote: "Je faisais appel à un rédacteur à 500€/mois. Maintenant j'ai des textes de meilleure qualité pour 49€/mois.",
    name: 'Karim B.',
    role: "Fondateur d'une boutique Shopify",
    avatar: 'KB',
  },
  {
    quote: 'Notre agence utilise Plume pour tous nos clients. Les textes sont parfaitement adaptés au marché français.',
    name: 'Marie-Anne T.',
    role: 'Directrice agence digitale, Lyon',
    avatar: 'MT',
  },
]

const plans = [
  {
    name: 'Gratuit',
    price: '0',
    period: '',
    description: 'Pour tester sans engagement',
    features: ['5 générations / mois', '8 templates inclus', 'Historique 7 jours', 'Support par email'],
    cta: 'Commencer gratuitement',
    href: '/register',
    highlight: false,
    badge: null,
  },
  {
    name: 'Starter',
    price: '19',
    period: '/ mois',
    description: 'Parfait pour les freelances',
    features: ['100 générations / mois', '8 templates inclus', 'Historique illimité', 'Support prioritaire', 'Export en 1 clic'],
    cta: 'Démarrer Starter',
    href: '/register?plan=starter',
    highlight: false,
    badge: null,
  },
  {
    name: 'Pro',
    price: '49',
    period: '/ mois',
    description: 'Pour les créateurs actifs',
    features: ['Générations illimitées', '8 templates inclus', 'Historique illimité', 'Support chat en direct', 'Export en 1 clic', 'Accès early aux nouveaux templates'],
    cta: 'Démarrer Pro',
    href: '/register?plan=pro',
    highlight: true,
    badge: 'Plus populaire',
  },
  {
    name: 'Agence',
    price: '99',
    period: '/ mois',
    description: 'Pour les équipes & agences',
    features: ['Générations illimitées', '5 utilisateurs inclus', 'Historique illimité', 'Support dédié', 'Onboarding personnalisé', 'Facturation pro (TVA)'],
    cta: 'Démarrer Agence',
    href: '/register?plan=agency',
    highlight: false,
    badge: null,
  },
]

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
                <span className="text-white text-sm font-bold">P</span>
              </div>
              <span className="text-xl font-bold text-slate-900">Plume</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">Fonctionnalités</a>
              <a href="#templates" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">Templates</a>
              <a href="#pricing" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">Tarifs</a>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/login">
                <Button variant="ghost" size="sm">Se connecter</Button>
              </Link>
              <Link href="/register">
                <Button variant="gradient" size="sm">
                  Essai gratuit <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-24 hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="gradient" className="mb-6 inline-flex">
            <Star className="h-3 w-3 mr-1" /> Nouveau : Templates optimisés pour le marché français
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight mb-6 leading-tight">
            Le copywriting IA,{' '}
            <span className="gradient-text">enfin en français parfait</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed">
            Générez des posts LinkedIn, emails, publicités et descriptions produits
            en quelques secondes. Adapté au marché français, pas traduit de l&apos;anglais.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link href="/register">
              <Button variant="gradient" size="xl" className="w-full sm:w-auto shadow-xl shadow-indigo-200">
                Commencer gratuitement — 5 générations offertes
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
          <p className="text-sm text-slate-400 -mt-8 mb-12">Aucune carte bancaire requise</p>

          {/* Social proof */}
          <div className="flex flex-wrap justify-center gap-8 text-center">
            {[
              { value: '2 400+', label: 'utilisateurs actifs' },
              { value: '180 000+', label: 'textes générés' },
              { value: '4.8/5', label: 'note moyenne' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                <div className="text-sm text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Dashboard mockup */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <div className="rounded-2xl border border-slate-200 shadow-2xl shadow-indigo-100 overflow-hidden bg-white">
            <div className="bg-slate-50 border-b border-slate-200 px-4 py-3 flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-red-400" />
              <div className="h-3 w-3 rounded-full bg-amber-400" />
              <div className="h-3 w-3 rounded-full bg-emerald-400" />
              <div className="flex-1 ml-4 bg-white rounded-md border border-slate-200 px-3 py-1 text-xs text-slate-400">
                plume-ai.fr/dashboard/generate
              </div>
            </div>
            <div className="p-6 bg-slate-50">
              <div className="grid grid-cols-3 gap-4 h-64">
                <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col gap-2">
                  <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600" />
                  {['💼', '📧', '📱', '🛍️', '✍️'].map((emoji, i) => (
                    <div key={i} className={`flex items-center gap-2 p-2 rounded-lg text-xs ${i === 0 ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500'}`}>
                      <span>{emoji}</span>
                      <div className={`h-2 rounded-full ${i === 0 ? 'bg-indigo-300 w-16' : 'bg-slate-200 w-12'}`} />
                    </div>
                  ))}
                </div>
                <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col gap-3">
                  <div className="h-3 bg-slate-100 rounded w-3/4" />
                  <div className="h-16 bg-slate-50 rounded-lg border border-slate-200" />
                  <div className="h-3 bg-slate-100 rounded w-1/2" />
                  <div className="h-10 bg-slate-50 rounded-lg border border-slate-200" />
                  <div className="h-9 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-lg mt-auto" />
                </div>
                <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col gap-2">
                  <div className="flex gap-2 items-center">
                    <div className="h-2 w-2 rounded-full bg-emerald-400" />
                    <div className="h-2 bg-slate-100 rounded w-16" />
                  </div>
                  {[72, 60, 84, 48, 66, 54, 72].map((w, i) => (
                    <div key={i} className="h-2 bg-slate-100 rounded" style={{ width: `${w}px` }} />
                  ))}
                  <div className="mt-2 flex gap-2">
                    <div className="h-7 w-20 bg-indigo-50 rounded-lg border border-indigo-200" />
                    <div className="h-7 w-16 bg-slate-100 rounded-lg" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Fonctionnalités</Badge>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Tout ce dont vous avez besoin pour écrire plus vite
            </h2>
            <p className="text-lg text-slate-500 max-w-xl mx-auto">
              Conçu spécifiquement pour les entrepreneurs, freelances et agences françaises.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="p-6 rounded-xl border border-slate-200 hover:border-indigo-200 hover:shadow-md transition-all duration-200 card-hover">
                <div className="h-10 w-10 rounded-lg bg-slate-50 flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates */}
      <section id="templates" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Templates</Badge>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">8 templates pour tous vos besoins</h2>
            <p className="text-lg text-slate-500 max-w-xl mx-auto">
              Chaque template est optimisé pour les spécificités culturelles et linguistiques du marché français.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {templates.map((template) => (
              <div key={template.name} className="p-5 rounded-xl bg-white border border-slate-200 hover:border-indigo-200 hover:shadow-md transition-all duration-200 card-hover text-center">
                <div className="text-3xl mb-3">{template.icon}</div>
                <h3 className="font-semibold text-slate-900 text-sm mb-1">{template.name}</h3>
                <p className="text-xs text-slate-500">{template.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/register">
              <Button variant="outline" size="lg">
                Essayer tous les templates gratuitement
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Témoignages</Badge>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Ils utilisent Plume chaque semaine</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="p-6 rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 text-sm leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Tarifs</Badge>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Simple, transparent, sans surprise</h2>
            <p className="text-lg text-slate-500">Résiliez à tout moment. Pas d&apos;engagement annuel obligatoire.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
            {plans.map((plan) => (
              <div key={plan.name} className={`rounded-xl border-2 bg-white p-6 flex flex-col ${plan.highlight ? 'border-indigo-500 shadow-xl shadow-indigo-100 lg:scale-105' : 'border-slate-200'}`}>
                {plan.badge && (
                  <Badge variant="gradient" className="self-start mb-3 text-xs">{plan.badge}</Badge>
                )}
                <h3 className="font-bold text-slate-900 text-lg mb-1">{plan.name}</h3>
                <p className="text-sm text-slate-500 mb-4">{plan.description}</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-slate-900">{plan.price}€</span>
                  <span className="text-slate-500 ml-1">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-slate-600">
                      <Check className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link href={plan.href}>
                  <Button variant={plan.highlight ? 'gradient' : 'outline'} className="w-full">
                    {plan.cta}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Prêt à écrire 10x plus vite ?</h2>
          <p className="text-indigo-200 text-lg mb-8">
            Rejoignez 2 400+ professionnels français qui utilisent Plume chaque semaine.
            Vos 5 premières générations sont gratuites.
          </p>
          <Link href="/register">
            <Button size="xl" className="bg-white text-indigo-700 hover:bg-indigo-50 shadow-xl font-semibold">
              Commencer gratuitement
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
          <p className="mt-4 text-indigo-300 text-sm">Aucune carte bancaire requise · Annulation à tout moment</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-900 text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
                  <span className="text-white text-sm font-bold">P</span>
                </div>
                <span className="text-white font-bold text-lg">Plume</span>
              </div>
              <p className="text-sm leading-relaxed">Le copywriting IA conçu pour le marché français.</p>
            </div>
            {[
              { title: 'Produit', links: ['Templates', 'Tarifs', 'Changelog', 'API (bientôt)'] },
              { title: 'Entreprise', links: ['À propos', 'Blog', 'Affiliés', 'Contact'] },
              { title: 'Légal', links: ['CGU', 'Politique de confidentialité', 'Mentions légales', 'RGPD'] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-white font-semibold mb-4 text-sm">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}><a href="#" className="text-sm hover:text-white transition-colors">{link}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm">© 2025 Plume. Tous droits réservés. Fait avec ♥ en France.</p>
            <p className="text-xs">Propulsé par Claude d&apos;Anthropic · Hébergé en Europe · Conforme RGPD</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
