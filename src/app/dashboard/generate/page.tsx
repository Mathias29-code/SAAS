'use client'

import { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import { toast } from 'sonner'
import { Wand2, Copy, RotateCcw, ChevronDown, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { TEMPLATES, Template, TemplateId } from '@/types'
import { cn } from '@/lib/utils'
import { Suspense } from 'react'

function GenerateForm() {
  const searchParams = useSearchParams()
  const initialTemplate = searchParams.get('template') as TemplateId | null

  const [selectedTemplate, setSelectedTemplate] = useState<Template>(
    TEMPLATES.find((t) => t.id === initialTemplate) || TEMPLATES[0]
  )
  const [fields, setFields] = useState<Record<string, string>>({})
  const [tone, setTone] = useState(selectedTemplate.tone_options?.[0] || 'Professionnel')
  const [output, setOutput] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [showTemplateList, setShowTemplateList] = useState(false)

  const resetForm = useCallback(() => {
    setFields({})
    setTone(selectedTemplate.tone_options?.[0] || 'Professionnel')
    setOutput('')
  }, [selectedTemplate])

  useEffect(() => {
    resetForm()
  }, [selectedTemplate, resetForm])

  async function handleGenerate() {
    const missingFields = selectedTemplate.fields
      .filter((f) => f.required && !fields[f.id]?.trim())
      .map((f) => f.label)

    if (missingFields.length > 0) {
      toast.error(`Champs requis manquants : ${missingFields.join(', ')}`)
      return
    }

    setLoading(true)
    setOutput('')

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          templateId: selectedTemplate.id,
          fields,
          tone,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        toast.error(data.error || 'Erreur lors de la génération')
        return
      }

      setOutput(data.output)
      toast.success('Texte généré avec succès !')
    } catch {
      toast.error('Erreur de connexion. Vérifiez votre connexion internet.')
    } finally {
      setLoading(false)
    }
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(output)
    setCopied(true)
    toast.success('Texte copié dans le presse-papiers !')
    setTimeout(() => setCopied(false), 2000)
  }

  const categories = [...new Set(TEMPLATES.map((t) => t.category))]

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">Générer un texte</h1>
        <p className="text-slate-500">Choisissez un template, remplissez les champs et laissez l&apos;IA faire le travail.</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Template selector — left column on desktop */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <button
              className="w-full flex items-center justify-between p-4 lg:cursor-default"
              onClick={() => setShowTemplateList(!showTemplateList)}
            >
              <span className="text-sm font-semibold text-slate-900">Templates</span>
              <ChevronDown className={cn('h-4 w-4 text-slate-400 lg:hidden transition-transform', showTemplateList && 'rotate-180')} />
            </button>

            <div className={cn('lg:block', showTemplateList ? 'block' : 'hidden')}>
              {categories.map((category) => (
                <div key={category}>
                  <div className="px-4 py-2 bg-slate-50 border-y border-slate-100">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{category}</span>
                  </div>
                  {TEMPLATES.filter((t) => t.category === category).map((template) => (
                    <button
                      key={template.id}
                      className={cn(
                        'w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0',
                        selectedTemplate.id === template.id && 'bg-indigo-50 hover:bg-indigo-50'
                      )}
                      onClick={() => {
                        setSelectedTemplate(template)
                        setShowTemplateList(false)
                      }}
                    >
                      <span className="text-xl">{template.icon}</span>
                      <div className="min-w-0">
                        <div className={cn('text-sm font-medium truncate', selectedTemplate.id === template.id ? 'text-indigo-700' : 'text-slate-900')}>
                          {template.name}
                        </div>
                        <div className="text-xs text-slate-400 truncate">{template.description.slice(0, 45)}...</div>
                      </div>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Form + Output — right columns */}
        <div className="lg:col-span-3 space-y-4">
          {/* Form card */}
          <Card>
            <CardContent className="p-5 space-y-4">
              {/* Template header */}
              <div className="flex items-start gap-3 pb-2 border-b border-slate-100">
                <span className="text-3xl">{selectedTemplate.icon}</span>
                <div>
                  <h2 className="font-semibold text-slate-900">{selectedTemplate.name}</h2>
                  <p className="text-sm text-slate-500">{selectedTemplate.description}</p>
                </div>
              </div>

              {/* Fields */}
              {selectedTemplate.fields.map((field) => (
                <div key={field.id} className="space-y-1.5">
                  <Label htmlFor={field.id}>
                    {field.label}
                    {field.required && <span className="text-red-500 ml-1">*</span>}
                  </Label>
                  {field.type === 'textarea' ? (
                    <Textarea
                      id={field.id}
                      placeholder={field.placeholder}
                      value={fields[field.id] || ''}
                      onChange={(e) => setFields((prev) => ({ ...prev, [field.id]: e.target.value }))}
                      className="min-h-[80px]"
                    />
                  ) : (
                    <Input
                      id={field.id}
                      placeholder={field.placeholder}
                      value={fields[field.id] || ''}
                      onChange={(e) => setFields((prev) => ({ ...prev, [field.id]: e.target.value }))}
                    />
                  )}
                </div>
              ))}

              {/* Tone selector */}
              {selectedTemplate.tone_options && (
                <div className="space-y-2">
                  <Label>Ton</Label>
                  <div className="flex flex-wrap gap-2">
                    {selectedTemplate.tone_options.map((t) => (
                      <button
                        key={t}
                        onClick={() => setTone(t)}
                        className={cn(
                          'px-3 py-1.5 rounded-full text-xs font-medium border transition-all',
                          tone === t
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-600'
                        )}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3 pt-1">
                <Button
                  onClick={handleGenerate}
                  loading={loading}
                  variant="gradient"
                  className="flex-1"
                  size="lg"
                >
                  <Wand2 className="h-4 w-4" />
                  Générer avec l&apos;IA
                </Button>
                {(output || Object.keys(fields).length > 0) && (
                  <Button variant="outline" size="lg" onClick={resetForm} title="Réinitialiser">
                    <RotateCcw className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Output card */}
          {(output || loading) && (
            <Card className={cn('transition-all duration-300', output ? 'opacity-100' : 'opacity-60')}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span className="text-sm font-semibold text-slate-900">Résultat généré</span>
                    <Badge variant="success" className="text-xs">IA</Badge>
                  </div>
                  {output && (
                    <Button variant="outline" size="sm" onClick={handleCopy}>
                      {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                      {copied ? 'Copié !' : 'Copier'}
                    </Button>
                  )}
                </div>

                {loading ? (
                  <div className="space-y-2 animate-pulse">
                    {[80, 60, 90, 70, 50, 75].map((w, i) => (
                      <div key={i} className="h-3 bg-slate-100 rounded" style={{ width: `${w}%` }} />
                    ))}
                  </div>
                ) : (
                  <div className="prose-output text-sm text-slate-700 bg-slate-50 rounded-lg p-4 max-h-96 overflow-y-auto border border-slate-100">
                    {output}
                  </div>
                )}

                {output && (
                  <div className="flex gap-2 mt-4">
                    <Button variant="gradient" size="sm" onClick={handleGenerate} loading={loading}>
                      <RotateCcw className="h-3.5 w-3.5" />
                      Régénérer
                    </Button>
                    <Button variant="outline" size="sm" onClick={handleCopy}>
                      {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                      Copier le texte
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

export default function GeneratePage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-slate-500">Chargement...</div>}>
      <GenerateForm />
    </Suspense>
  )
}
