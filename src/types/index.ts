export type Plan = 'free' | 'starter' | 'pro' | 'agency'

export interface Profile {
  id: string
  email: string
  full_name: string | null
  avatar_url: string | null
  plan: Plan
  credits_used: number
  credits_limit: number
  stripe_customer_id: string | null
  stripe_subscription_id: string | null
  subscription_status: string | null
  created_at: string
}

export interface Generation {
  id: string
  user_id: string
  template_id: string
  template_name: string
  input_data: Record<string, string>
  output: string
  tokens_used: number
  created_at: string
}

export type TemplateId =
  | 'linkedin-post'
  | 'email-marketing'
  | 'facebook-ad'
  | 'product-description'
  | 'blog-intro'
  | 'bio'
  | 'cold-email'
  | 'slogan'

export interface Template {
  id: TemplateId
  name: string
  description: string
  icon: string
  category: string
  fields: TemplateField[]
  tone_options?: string[]
}

export interface TemplateField {
  id: string
  label: string
  placeholder: string
  type: 'input' | 'textarea' | 'select'
  options?: string[]
  required: boolean
}

export const PLANS: Record<Plan, { name: string; price: number; credits: number; priceId: string }> = {
  free: { name: 'Gratuit', price: 0, credits: 5, priceId: '' },
  starter: { name: 'Starter', price: 19, credits: 100, priceId: process.env.NEXT_PUBLIC_STRIPE_STARTER_PRICE_ID || '' },
  pro: { name: 'Pro', price: 49, credits: -1, priceId: process.env.NEXT_PUBLIC_STRIPE_PRO_PRICE_ID || '' },
  agency: { name: 'Agence', price: 99, credits: -1, priceId: process.env.NEXT_PUBLIC_STRIPE_AGENCY_PRICE_ID || '' },
}

export const TEMPLATES: Template[] = [
  {
    id: 'linkedin-post',
    name: 'Post LinkedIn',
    description: 'Créez des posts LinkedIn engageants qui génèrent des impressions et des interactions',
    icon: '💼',
    category: 'Réseaux sociaux',
    fields: [
      { id: 'topic', label: 'Sujet du post', placeholder: 'Ex: Mon retour d\'expérience sur le freelance', type: 'textarea', required: true },
      { id: 'audience', label: 'Audience cible', placeholder: 'Ex: Dirigeants de PME, développeurs, marketeurs', type: 'input', required: true },
      { id: 'goal', label: 'Objectif', placeholder: 'Ex: Générer des leads, partager un apprentissage', type: 'input', required: false },
    ],
    tone_options: ['Professionnel', 'Inspirant', 'Informatif', 'Storytelling', 'Humoristique'],
  },
  {
    id: 'email-marketing',
    name: 'Email Marketing',
    description: 'Rédigez des emails marketing percutants avec des taux d\'ouverture élevés',
    icon: '📧',
    category: 'Email',
    fields: [
      { id: 'product', label: 'Produit / Service', placeholder: 'Ex: Formation en ligne sur le SEO', type: 'input', required: true },
      { id: 'offer', label: 'Offre / Promotion', placeholder: 'Ex: -30% pendant 48h, bonus exclusif', type: 'input', required: true },
      { id: 'audience', label: 'Segment d\'audience', placeholder: 'Ex: Clients inactifs depuis 3 mois', type: 'input', required: false },
    ],
    tone_options: ['Urgent', 'Amical', 'Professionnel', 'Exclusif', 'Informatif'],
  },
  {
    id: 'facebook-ad',
    name: 'Publicité Facebook/Instagram',
    description: 'Créez des accroches et textes publicitaires qui convertissent',
    icon: '📱',
    category: 'Publicité',
    fields: [
      { id: 'product', label: 'Produit / Service', placeholder: 'Ex: Application de gestion de budget', type: 'input', required: true },
      { id: 'pain_point', label: 'Problème résolu', placeholder: 'Ex: Fin de mois difficile, dépenses incontrôlées', type: 'textarea', required: true },
      { id: 'cta', label: 'Appel à l\'action', placeholder: 'Ex: Essai gratuit 14 jours, Télécharger maintenant', type: 'input', required: false },
    ],
    tone_options: ['Direct', 'Émotionnel', 'Humoristique', 'Autoritaire', 'Intriguant'],
  },
  {
    id: 'product-description',
    name: 'Description Produit',
    description: 'Rédigez des fiches produits persuasives qui boostent vos conversions',
    icon: '🛍️',
    category: 'E-commerce',
    fields: [
      { id: 'product_name', label: 'Nom du produit', placeholder: 'Ex: Veste en cuir artisanale', type: 'input', required: true },
      { id: 'features', label: 'Caractéristiques principales', placeholder: 'Ex: Cuir pleine fleur, couture main, taille ajustable', type: 'textarea', required: true },
      { id: 'target', label: 'Client idéal', placeholder: 'Ex: Hommes 30-45 ans, style urbain premium', type: 'input', required: false },
    ],
    tone_options: ['Luxe', 'Accessible', 'Technique', 'Lifestyle', 'Poétique'],
  },
  {
    id: 'blog-intro',
    name: 'Intro d\'Article de Blog',
    description: 'Accrochez vos lecteurs dès les premières lignes et réduisez le taux de rebond',
    icon: '✍️',
    category: 'Blog / SEO',
    fields: [
      { id: 'title', label: 'Titre de l\'article', placeholder: 'Ex: Comment doubler ses revenus freelance en 6 mois', type: 'input', required: true },
      { id: 'keywords', label: 'Mots-clés SEO', placeholder: 'Ex: freelance, augmenter revenus, stratégie', type: 'input', required: false },
      { id: 'audience', label: 'Lecteur cible', placeholder: 'Ex: Freelances débutants qui veulent se lancer', type: 'input', required: false },
    ],
    tone_options: ['Éducatif', 'Storytelling', 'Analytique', 'Conversationnel', 'Expert'],
  },
  {
    id: 'bio',
    name: 'Bio Professionnelle',
    description: 'Présentez-vous de façon mémorable sur LinkedIn, votre site ou vos réseaux',
    icon: '👤',
    category: 'Personal branding',
    fields: [
      { id: 'job', label: 'Métier / Titre', placeholder: 'Ex: Consultant en transformation digitale', type: 'input', required: true },
      { id: 'achievements', label: 'Réalisations clés', placeholder: 'Ex: 10 ans d\'expérience, 50+ clients accompagnés', type: 'textarea', required: true },
      { id: 'platform', label: 'Plateforme', placeholder: 'Ex: LinkedIn, Site web, Twitter', type: 'input', required: false },
    ],
    tone_options: ['Professionnel', 'Personnel', 'Expert', 'Accessible', 'Inspirant'],
  },
  {
    id: 'cold-email',
    name: 'Email de Prospection',
    description: 'Rédigez des emails froids qui obtiennent des réponses et des RDV',
    icon: '🎯',
    category: 'Vente',
    fields: [
      { id: 'prospect_role', label: 'Rôle du prospect', placeholder: 'Ex: Directeur Marketing d\'une PME', type: 'input', required: true },
      { id: 'value_prop', label: 'Votre proposition de valeur', placeholder: 'Ex: J\'aide les PME à tripler leur trafic organique en 3 mois', type: 'textarea', required: true },
      { id: 'context', label: 'Contexte / Accroche', placeholder: 'Ex: J\'ai vu votre post LinkedIn sur les difficultés de recrutement', type: 'input', required: false },
    ],
    tone_options: ['Direct', 'Curieux', 'Confiant', 'Personnalisé', 'Bref'],
  },
  {
    id: 'slogan',
    name: 'Slogan / Tagline',
    description: 'Trouvez la phrase qui résume votre marque et reste gravée dans les esprits',
    icon: '⚡',
    category: 'Branding',
    fields: [
      { id: 'brand', label: 'Nom de la marque', placeholder: 'Ex: NovaBuild', type: 'input', required: true },
      { id: 'activity', label: 'Activité / Produit', placeholder: 'Ex: Application de gestion de projets pour équipes distantes', type: 'textarea', required: true },
      { id: 'values', label: 'Valeurs de la marque', placeholder: 'Ex: Simplicité, efficacité, collaboration', type: 'input', required: false },
    ],
    tone_options: ['Punchy', 'Sérieux', 'Créatif', 'Simple', 'Premium'],
  },
]
