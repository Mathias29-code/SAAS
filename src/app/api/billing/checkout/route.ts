import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createCheckoutSession } from '@/lib/stripe'

export async function POST(request: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Non authentifié' }, { status: 401 })
  }

  const { priceId } = await request.json()
  if (!priceId) {
    return NextResponse.json({ error: 'Price ID manquant' }, { status: 400 })
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('stripe_customer_id')
    .eq('id', user.id)
    .single()

  const origin = request.headers.get('origin') || process.env.NEXT_PUBLIC_APP_URL || ''

  const session = await createCheckoutSession({
    priceId,
    customerId: profile?.stripe_customer_id,
    userId: user.id,
    successUrl: `${origin}/dashboard/settings?success=true`,
    cancelUrl: `${origin}/dashboard/settings`,
  })

  return NextResponse.json({ url: session.url })
}
