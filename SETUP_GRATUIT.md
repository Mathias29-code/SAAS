# 🚀 Guide de lancement gratuit — Plume

Ce guide te montre comment lancer ton SaaS **sans dépenser un seul euro**, étape par étape.

**Temps estimé : 45 min à 1h** (la première fois).

---

## 💰 Combien ça coûte vraiment ?

| Service | Coût | Limite gratuite |
|---------|------|-----------------|
| **Vercel** (hosting) | 0 € | 100 GB de trafic / mois |
| **Supabase** (BDD + auth) | 0 € | 50 000 utilisateurs, 500 MB |
| **Mistral AI** (IA) | 0 € | Rate limit faible mais OK pour démarrer |
| **Stripe** (paiements) | 0 € | Commission ~5% **seulement quand tu encaisses** |
| **Domaine** | 0 € | `plume.vercel.app` au début |
| **TOTAL** | **0 €** | |

Quand tu encaisses 100€, tu reçois ~95€. C'est tout.

---

## 📋 Les 5 étapes

### Étape 1️⃣ — Créer ton projet Supabase (15 min)

**Supabase** = ta base de données + auth + emails. C'est le cœur du SaaS.

1. Va sur [supabase.com](https://supabase.com) et clique **Start your project**
2. Connecte-toi avec GitHub (gratuit)
3. **New Project** :
   - **Name** : `plume`
   - **Database Password** : génère un mot de passe fort (sauvegarde-le !)
   - **Region** : **Frankfurt (eu-central-1)** ⚠️ Important pour rester en UE (RGPD)
   - **Plan** : Free
4. Attends 2 minutes que le projet se crée
5. Quand c'est prêt, va dans **SQL Editor** (icône à gauche)
6. Clique **New query**, puis colle TOUT le contenu du fichier `supabase-schema.sql` (à la racine du projet)
7. Clique **Run** → tu devrais voir "Success. No rows returned"

✅ **Récupère tes clés** :
- Va dans **Project Settings** > **API**
- Note quelque part :
  - `Project URL` → ce sera `NEXT_PUBLIC_SUPABASE_URL`
  - `anon public` key → ce sera `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `service_role` key → ce sera `SUPABASE_SERVICE_ROLE_KEY` (⚠️ SECRET, jamais en public)

---

### Étape 2️⃣ — Obtenir une clé Mistral AI gratuite (5 min)

**Mistral** = l'IA française qui génère les textes.

1. Va sur [console.mistral.ai](https://console.mistral.ai)
2. Crée un compte (peut demander un numéro de téléphone pour la vérification)
3. Une fois connecté, va dans **API Keys** (menu à gauche)
4. Clique **Create new key**
5. Donne-lui un nom (ex: `plume-prod`)
6. **Copie la clé immédiatement** (elle ne sera plus jamais affichée)

✅ Cette clé devient `MISTRAL_API_KEY` dans ton `.env.local`.

> 💡 **Bon à savoir** : Le plan gratuit "Experiment" a un rate limit de ~1 req/seconde. C'est largement suffisant pour démarrer. Si tu dépasses, tu peux switcher vers Gemini (Google) ou Groq plus tard.

---

### Étape 3️⃣ — Configurer Stripe en mode TEST (15 min)

**Stripe** = pour encaisser les paiements. Tu peux tout tester sans engagement.

1. Crée un compte sur [stripe.com](https://stripe.com)
2. Pas besoin de finaliser l'activation tout de suite — reste en **mode TEST** (toggle en haut à droite)
3. **Récupère les clés de test** :
   - **Developers** > **API keys**
   - Copie `Publishable key` et `Secret key` (commencent par `pk_test_` et `sk_test_`)

#### Créer les 3 produits

Va dans **Products** > **+ Add product** et crée 3 produits :

**Produit 1 : Plume Starter**
- Nom : `Plume Starter`
- Pricing : `19.00 EUR`
- Billing period : `Monthly`
- ✅ Save → copie le `price_xxx` qui apparaît

**Produit 2 : Plume Pro**
- Nom : `Plume Pro`
- Pricing : `49.00 EUR`
- Billing period : `Monthly`

**Produit 3 : Plume Agence**
- Nom : `Plume Agence`
- Pricing : `99.00 EUR`
- Billing period : `Monthly`

✅ **Note les 3 `price_xxx`** que tu obtiens — ils vont dans `.env.local` :
- `NEXT_PUBLIC_STRIPE_STARTER_PRICE_ID`
- `NEXT_PUBLIC_STRIPE_PRO_PRICE_ID`
- `NEXT_PUBLIC_STRIPE_AGENCY_PRICE_ID`

#### Webhook (à faire après le déploiement Vercel)

On configurera le webhook après avoir déployé sur Vercel (besoin de l'URL publique).

> 💡 Cartes de test Stripe pour valider que tout marche :
> - Numéro : `4242 4242 4242 4242`
> - Date : n'importe quelle date future
> - CVC : 3 chiffres au hasard

---

### Étape 4️⃣ — Tester en local (5 min)

1. Crée le fichier `.env.local` :
   ```bash
   cp .env.local.example .env.local
   ```

2. Remplis-le avec toutes les valeurs que tu as récupérées aux étapes 1-3

3. Installe les dépendances et lance le serveur :
   ```bash
   npm install
   npm run dev
   ```

4. Ouvre [http://localhost:3000](http://localhost:3000)

5. **Teste le flow complet** :
   - Crée un compte (`/register`)
   - Vérifie ton email (Supabase t'envoie un lien)
   - Connecte-toi
   - Va sur `/dashboard/generate`
   - Génère un texte avec un template
   - Vérifie qu'il apparaît dans `/dashboard/history`

Si tout marche → tu es prêt à déployer.

---

### Étape 5️⃣ — Déployer sur Vercel gratuitement (10 min)

1. Crée un compte sur [vercel.com](https://vercel.com) (connecte-toi avec GitHub)

2. Si ton repo n'est pas encore sur GitHub :
   ```bash
   git push origin claude/great-turing-bIpwV
   ```
   (ou crée un repo public si tu n'en as pas)

3. Sur Vercel, clique **Add New...** > **Project**

4. Sélectionne ton repo `SAAS`

5. Dans **Environment Variables**, ajoute toutes les variables de ton `.env.local` :
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `MISTRAL_API_KEY`
   - `STRIPE_SECRET_KEY`
   - `STRIPE_WEBHOOK_SECRET` (à mettre à jour plus tard, étape 6)
   - `NEXT_PUBLIC_STRIPE_STARTER_PRICE_ID`
   - `NEXT_PUBLIC_STRIPE_PRO_PRICE_ID`
   - `NEXT_PUBLIC_STRIPE_AGENCY_PRICE_ID`
   - `NEXT_PUBLIC_APP_URL` → mets `https://plume-xxx.vercel.app` (sera connu après le deploy)

6. Clique **Deploy** → ~2 min plus tard, ton site est en ligne sur `https://plume-xxx.vercel.app`

7. **Mets à jour `NEXT_PUBLIC_APP_URL`** avec ta vraie URL Vercel et redéploie.

---

### Étape 6️⃣ — Webhook Stripe (5 min)

1. Sur ton dashboard Stripe (mode TEST), va dans **Developers** > **Webhooks**
2. Clique **+ Add endpoint**
3. **Endpoint URL** : `https://plume-xxx.vercel.app/api/webhooks/stripe`
4. **Events to listen to** : sélectionne ces 3 events :
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
5. Clique **Add endpoint**
6. Sur la page du webhook, clique **Reveal** sous **Signing secret** → copie le `whsec_xxx`
7. Sur Vercel, mets à jour `STRIPE_WEBHOOK_SECRET` avec cette valeur, puis redéploie

---

## ✅ Tu es en ligne !

Ton SaaS tourne maintenant à `https://plume-xxx.vercel.app`. Tu peux :
- Créer des comptes
- Générer des textes
- Payer (en mode test) avec la carte `4242 4242 4242 4242`

---

## 🚀 Étapes suivantes pour gagner de l'argent

Maintenant que le SaaS est en ligne **gratuitement**, voici la roadmap pour générer du revenu :

### Phase 1 — Pré-launch (Semaine 1-2)
- [ ] Passer Stripe en mode LIVE (vérification d'identité, gratuite)
- [ ] Acheter le domaine `plume.fr` ou `plume-ai.fr` (~10€/an chez OVH ou Gandi) — **OPTIONNEL**
- [ ] Configurer Resend pour les emails marketing (free tier : 100 emails/jour)
- [ ] Tester avec 5-10 amis/connaissances pour valider le produit

### Phase 2 — Lancement (Semaine 3)
- [ ] Poster sur LinkedIn FR avec un template Plume généré (méta-marketing)
- [ ] Submit sur ProductHunt FR
- [ ] Poster sur IndieHackers
- [ ] Reddit français : r/france, r/entrepreneur, r/freelance_FR
- [ ] Demander à 10 créateurs LinkedIn FR de tester (cold DM)

### Phase 3 — Croissance (Mois 2-3)
- [ ] Lancer un programme d'affiliation (20% de récurrence)
- [ ] SEO : 5 articles de blog sur des mots-clés français
- [ ] Partenariats avec des agences digitales FR
- [ ] LinkedIn ads ciblés FR (~50€/mois quand tu auras du revenu)

### Objectif réaliste : 1 000 € MRR en 3-6 mois
- 30 clients Starter (19€) + 10 clients Pro (49€) = 1 060 €/mois
- Ça reste accessible avec un effort solo régulier

---

## 🆘 En cas de problème

- **Build qui échoue sur Vercel** → vérifie que toutes les env vars sont bien configurées
- **Mistral 429 (rate limit)** → tu envoies trop de requêtes par seconde, ajoute un délai
- **Stripe webhook ne marche pas** → vérifie que `STRIPE_WEBHOOK_SECRET` correspond bien
- **Email de Supabase ne part pas** → en free tier, parfois la délivrabilité est faible. Configure un SMTP custom (Resend) plus tard

---

**Bon lancement ! 🚀**
