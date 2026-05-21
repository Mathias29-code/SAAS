import { NextRequest, NextResponse } from 'next/server'
import { generateContent } from '@/lib/llm'
import { createClient } from '@/lib/supabase/server'
import { TemplateId } from '@/types'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { templateId, fields, tone } = body as {
      templateId: TemplateId
      fields: Record<string, string>
      tone: string
    }

    if (!templateId || !fields || !tone) {
      return NextResponse.json({ error: 'Paramètres manquants' }, { status: 400 })
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const mistralKey = process.env.MISTRAL_API_KEY

    if (!mistralKey) {
      return NextResponse.json(
        { error: 'Clé API Mistral non configurée. Créez une clé gratuite sur console.mistral.ai et ajoutez MISTRAL_API_KEY dans votre .env.local' },
        { status: 500 }
      )
    }

    let userId: string | null = null
    let userPlan: string = 'free'
    let creditsUsed: number = 0
    let creditsLimit: number = 5

    if (supabaseUrl) {
      const supabase = await createClient()
      const { data: { user } } = await supabase.auth.getUser()

      if (!user) {
        return NextResponse.json({ error: 'Non authentifié' }, { status: 401 })
      }

      userId = user.id

      const { data: profile } = await supabase
        .from('profiles')
        .select('plan, credits_used, credits_limit')
        .eq('id', userId)
        .single()

      if (profile) {
        userPlan = profile.plan
        creditsUsed = profile.credits_used
        creditsLimit = profile.credits_limit
      }

      if (creditsLimit !== -1 && creditsUsed >= creditsLimit) {
        return NextResponse.json(
          { error: 'Limite de générations atteinte. Passez à un plan supérieur pour continuer.' },
          { status: 429 }
        )
      }
    }

    const { output, tokensUsed } = await generateContent({ templateId, fields, tone, variations: 1 })

    if (supabaseUrl && userId) {
      const supabase = await createClient()

      await supabase.from('generations').insert({
        user_id: userId,
        template_id: templateId,
        template_name: templateId,
        input_data: fields,
        output,
        tokens_used: tokensUsed,
      })

      await supabase
        .from('profiles')
        .update({ credits_used: creditsUsed + 1 })
        .eq('id', userId)
    }

    return NextResponse.json({ output, tokensUsed })
  } catch (error) {
    console.error('Generate error:', error)
    const message = error instanceof Error ? error.message : 'Erreur interne'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
