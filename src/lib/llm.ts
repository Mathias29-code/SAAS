import { Mistral } from '@mistralai/mistralai'
import { TemplateId } from '@/types'

function getClient() {
  const apiKey = process.env.MISTRAL_API_KEY
  if (!apiKey) {
    throw new Error('MISTRAL_API_KEY non configurée. Créez une clé gratuite sur console.mistral.ai')
  }
  return new Mistral({ apiKey })
}

interface GenerateParams {
  templateId: TemplateId
  fields: Record<string, string>
  tone: string
  variations: number
}

export function buildPrompt(templateId: TemplateId, fields: Record<string, string>, tone: string): string {
  const toneInstruction = `Ton : ${tone}. Écris en français parfait, adapté au marché français.`

  const prompts: Record<TemplateId, string> = {
    'linkedin-post': `Tu es un expert en personal branding et copywriting LinkedIn.
${toneInstruction}

Crée un post LinkedIn accrocheur sur le sujet suivant :
- Sujet : ${fields.topic}
- Audience : ${fields.audience || 'Professionnels sur LinkedIn'}
- Objectif : ${fields.goal || 'Maximiser l\'engagement'}

Structure le post avec :
1. Une première ligne accrocheuse (hook)
2. Un développement structuré avec des espaces et des sauts de ligne
3. Une conclusion avec un appel à l'action ou une question
4. 3-5 hashtags pertinents

Format : optimisé pour LinkedIn, avec des sauts de ligne pour la lisibilité mobile.`,

    'email-marketing': `Tu es un expert en email marketing et copywriting.
${toneInstruction}

Rédige un email marketing complet pour :
- Produit / Service : ${fields.product}
- Offre : ${fields.offer}
- Segment : ${fields.audience || 'Liste email générale'}

Inclus :
1. Un objet d'email (A/B test : propose 2 variantes)
2. Un pré-header accrocheur
3. Le corps de l'email avec : accroche, valeur, offre, urgence, CTA
4. Une signature professionnelle

Optimise pour un taux d'ouverture et de conversion élevés.`,

    'facebook-ad': `Tu es un expert en publicité Facebook/Instagram et en copywriting de conversion.
${toneInstruction}

Crée une publicité performante pour :
- Produit / Service : ${fields.product}
- Problème résolu : ${fields.pain_point}
- CTA : ${fields.cta || 'En savoir plus'}

Génère 3 variantes de texte publicitaire :
- Variante A : accrocheuse (attention directe sur le problème)
- Variante B : storytelling (avant/après)
- Variante C : bénéfice direct (what's in it for me)

Chaque variante doit avoir : une accroche, un corps court, et un CTA clair.`,

    'product-description': `Tu es un expert en copywriting e-commerce et en persuasion.
${toneInstruction}

Rédige une fiche produit persuasive pour :
- Produit : ${fields.product_name}
- Caractéristiques : ${fields.features}
- Client cible : ${fields.target || 'Grand public'}

Inclus :
1. Un titre produit optimisé SEO + conversion
2. Une description courte (2-3 lignes) percutante
3. Une description longue structurée avec bénéfices et caractéristiques
4. 5 bullet points clés
5. Métadonnées SEO (title tag + meta description)`,

    'blog-intro': `Tu es un expert en SEO et en copywriting de contenu éditorial.
${toneInstruction}

Rédige une introduction d'article de blog pour :
- Titre : ${fields.title}
- Mots-clés : ${fields.keywords || 'À intégrer naturellement'}
- Lecteur cible : ${fields.audience || 'Professionnel francophone'}

L'introduction doit :
1. Accrocher avec une stat, question ou affirmation forte (1er paragraphe)
2. Identifier le problème/besoin du lecteur (2ème paragraphe)
3. Promettre la solution et ce que l'article va apporter (3ème paragraphe)
4. Se terminer avec une transition fluide vers le contenu

Longueur : 200-300 mots. Optimisée pour le SEO et le taux de lecture.`,

    'bio': `Tu es un expert en personal branding et en rédaction professionnelle.
${toneInstruction}

Rédige une bio professionnelle pour :
- Métier / Titre : ${fields.job}
- Réalisations : ${fields.achievements}
- Plateforme : ${fields.platform || 'LinkedIn'}

Génère 3 versions :
- Version courte (1 ligne, 150 caractères max) : pour Twitter/Instagram
- Version moyenne (3-5 lignes) : pour LinkedIn résumé
- Version longue (paragraphe complet) : pour site web ou portfolio

Chaque version doit inclure la valeur unique apportée et une phrase mémorable.`,

    'cold-email': `Tu es un expert en développement commercial et en copywriting de prospection B2B.
${toneInstruction}

Rédige un email de prospection pour :
- Rôle du prospect : ${fields.prospect_role}
- Proposition de valeur : ${fields.value_prop}
- Contexte / Accroche : ${fields.context || 'Prospection générale'}

Structure en 4 blocs ultra-courts :
1. Accroche personnalisée (1 phrase)
2. Problème identifié (1-2 phrases)
3. Solution proposée sans survendre (1-2 phrases)
4. CTA simple et sans friction (1 phrase)

Maximum 150 mots. Objet d'email + P.S. inclus.`,

    'slogan': `Tu es un expert en branding, naming et copywriting créatif.
${toneInstruction}

Crée des slogans / taglines pour :
- Marque : ${fields.brand}
- Activité : ${fields.activity}
- Valeurs : ${fields.values || 'Non spécifiées'}

Génère 10 slogans avec :
- 5 slogans courts (3-6 mots)
- 3 slogans moyens (7-10 mots)
- 2 slogans longs (11-15 mots)

Pour chaque slogan, indique brièvement l'angle créatif utilisé.
Pense à la mémorabilité, la différenciation et le marché français.`,
  }

  return prompts[templateId]
}

export async function generateContent(params: GenerateParams): Promise<{ output: string; tokensUsed: number }> {
  const prompt = buildPrompt(params.templateId, params.fields, params.tone)

  const client = getClient()
  const response = await client.chat.complete({
    model: process.env.MISTRAL_MODEL || 'mistral-small-latest',
    maxTokens: 2048,
    messages: [
      { role: 'user', content: prompt },
    ],
  })

  const firstChoice = response.choices?.[0]
  const content = firstChoice?.message?.content
  const output = typeof content === 'string'
    ? content
    : Array.isArray(content)
      ? content.map((c) => ('text' in c ? c.text : '')).join('\n')
      : ''

  const tokensUsed = (response.usage?.promptTokens || 0) + (response.usage?.completionTokens || 0)

  return { output, tokensUsed }
}
