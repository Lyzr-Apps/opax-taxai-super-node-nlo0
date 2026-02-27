'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Skeleton } from '@/components/ui/skeleton'
import { Separator } from '@/components/ui/separator'
import { FiCalendar, FiRefreshCw } from 'react-icons/fi'
import { Loader2 } from 'lucide-react'

interface StrategyAction {
  action?: string
  instrument?: string
  amount?: number
  section?: string
  tax_impact?: number
  priority?: string
}

interface StrategyMonth {
  month_number?: number
  month_label?: string
  theme?: string
  actions?: StrategyAction[]
  month_total?: number
}

export interface StrategyData {
  strategy_title?: string
  risk_profile?: string
  monthly_budget?: number
  total_additional_savings?: number
  total_tax_impact?: number
  months?: StrategyMonth[]
  summary?: string
  key_recommendations?: string[]
}

interface StrategyBlueprintProps {
  data: StrategyData | null
  isLoading: boolean
  error: string | null
  onGenerate: () => void
  onRegenerate: () => void
  hasAnalysis: boolean
}

function formatINR(val?: number) {
  if (val === undefined || val === null) return '--'
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(val)
}

function renderMarkdown(text: string) {
  if (!text) return null
  return (
    <div className="space-y-1">
      {text.split('\n').map((line, i) => {
        if (line.startsWith('- ') || line.startsWith('* ')) return <li key={i} className="ml-4 list-disc text-sm">{line.slice(2)}</li>
        if (!line.trim()) return <div key={i} className="h-1" />
        return <p key={i} className="text-sm leading-relaxed">{line}</p>
      })}
    </div>
  )
}

function getPriorityColor(priority?: string): string {
  const p = (priority ?? '').toLowerCase()
  if (p === 'high') return 'border-destructive/50 text-destructive'
  if (p === 'medium') return 'border-primary/50 text-primary'
  return 'border-muted-foreground/30 text-muted-foreground'
}

export default function StrategyBlueprint({ data, isLoading, error, onGenerate, onRegenerate, hasAnalysis }: StrategyBlueprintProps) {
  const months = Array.isArray(data?.months) ? data.months : []
  const recommendations = Array.isArray(data?.key_recommendations) ? data.key_recommendations : []
  const [activeTab, setActiveTab] = useState('1')

  return (
    <section className="py-16" id="strategy">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-10">
          <p className="text-xs tracking-widest uppercase text-primary mb-2">Strategy</p>
          <h2 className="text-2xl sm:text-3xl font-serif tracking-wider text-foreground">Your 6-Month Tax Optimization Plan</h2>
          <Separator className="w-24 mx-auto mt-4 bg-primary/30" />
        </div>

        {error && (
          <Card className="border border-destructive/30 bg-card/80 backdrop-blur-xl mb-6">
            <CardContent className="p-6 text-center">
              <p className="text-sm text-destructive tracking-wider">{error}</p>
            </CardContent>
          </Card>
        )}

        {!data && !isLoading && (
          <Card className="border border-border bg-card/80 backdrop-blur-xl">
            <CardContent className="p-12 text-center">
              <FiCalendar className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-lg font-serif tracking-wider text-muted-foreground mb-3">Generate Your Strategy</h3>
              <p className="text-xs text-muted-foreground/60 tracking-wider max-w-md mx-auto mb-6">
                {hasAnalysis
                  ? 'Based on your tax analysis, generate a personalized month-by-month investment plan.'
                  : 'Run the Tax Analysis first, then generate your optimization strategy.'}
              </p>
              <Button
                onClick={onGenerate}
                disabled={!hasAnalysis || isLoading}
                className="font-serif tracking-widest uppercase bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Generate Strategy
              </Button>
            </CardContent>
          </Card>
        )}

        {isLoading && (
          <div className="space-y-4">
            <Skeleton className="h-12 w-full" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-48" />
              ))}
            </div>
          </div>
        )}

        {data && !isLoading && (
          <div className="space-y-6">
            {/* Strategy Header */}
            <Card className="border border-primary/20 bg-card/80 backdrop-blur-xl">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-serif tracking-wider">{data?.strategy_title ?? 'Tax Optimization Strategy'}</h3>
                    <div className="flex items-center gap-3 mt-2">
                      {data?.risk_profile && <Badge variant="outline" className="text-xs border-primary/30 text-primary">{data.risk_profile}</Badge>}
                      {data?.monthly_budget !== undefined && (
                        <span className="text-xs text-muted-foreground tracking-wider">Budget: INR {formatINR(data.monthly_budget)}/mo</span>
                      )}
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={onRegenerate}
                    className="border-border text-muted-foreground hover:text-primary hover:border-primary/50"
                  >
                    <FiRefreshCw className="mr-2 h-3 w-3" />
                    Regenerate
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="bg-secondary/30 border border-border p-3 text-center">
                    <p className="text-xs text-muted-foreground tracking-wider mb-1">Total Savings</p>
                    <p className="text-lg font-mono text-primary">INR {formatINR(data?.total_additional_savings)}</p>
                  </div>
                  <div className="bg-secondary/30 border border-border p-3 text-center">
                    <p className="text-xs text-muted-foreground tracking-wider mb-1">Tax Impact</p>
                    <p className="text-lg font-mono text-primary">INR {formatINR(data?.total_tax_impact)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Month Tabs */}
            {months.length > 0 && (
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="w-full flex bg-secondary/30 border border-border h-auto flex-wrap">
                  {months.map((m, idx) => (
                    <TabsTrigger
                      key={idx}
                      value={String(m?.month_number ?? idx + 1)}
                      className="flex-1 min-w-[80px] text-xs tracking-wider data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                    >
                      {m?.month_label ?? `Month ${idx + 1}`}
                    </TabsTrigger>
                  ))}
                </TabsList>
                {months.map((m, idx) => {
                  const actions = Array.isArray(m?.actions) ? m.actions : []
                  return (
                    <TabsContent key={idx} value={String(m?.month_number ?? idx + 1)} className="mt-4">
                      <Card className="border border-border bg-card/80 backdrop-blur-xl">
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <div>
                              <CardTitle className="text-sm font-serif tracking-wider">{m?.month_label ?? `Month ${idx + 1}`}</CardTitle>
                              {m?.theme && <p className="text-xs text-primary tracking-wider mt-1">{m.theme}</p>}
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-muted-foreground tracking-wider">Month Total</p>
                              <p className="text-sm font-mono text-primary">INR {formatINR(m?.month_total)}</p>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          {actions.length > 0 ? (
                            <div className="space-y-3">
                              {actions.map((action, aIdx) => (
                                <div key={aIdx} className="flex items-start justify-between bg-secondary/20 border border-border p-3 gap-3">
                                  <div className="flex-1">
                                    <p className="text-sm font-medium">{action?.action ?? ''}</p>
                                    <div className="flex flex-wrap items-center gap-2 mt-1">
                                      {action?.instrument && <Badge variant="outline" className="text-xs border-border">{action.instrument}</Badge>}
                                      {action?.section && <span className="text-xs text-muted-foreground">{action.section}</span>}
                                      {action?.priority && (
                                        <Badge variant="outline" className={`text-xs ${getPriorityColor(action.priority)}`}>
                                          {action.priority}
                                        </Badge>
                                      )}
                                    </div>
                                  </div>
                                  <div className="text-right flex-shrink-0">
                                    <p className="text-sm font-mono">INR {formatINR(action?.amount)}</p>
                                    {action?.tax_impact !== undefined && (
                                      <p className="text-xs text-primary">Tax: INR {formatINR(action.tax_impact)}</p>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-xs text-muted-foreground text-center py-4">No actions for this month.</p>
                          )}
                        </CardContent>
                      </Card>
                    </TabsContent>
                  )
                })}
              </Tabs>
            )}

            {/* Summary & Recommendations */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data?.summary && (
                <Card className="border border-border bg-card/80 backdrop-blur-xl">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-serif tracking-wider uppercase text-muted-foreground">Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {renderMarkdown(data.summary)}
                  </CardContent>
                </Card>
              )}
              {recommendations.length > 0 && (
                <Card className="border border-border bg-card/80 backdrop-blur-xl">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-serif tracking-wider uppercase text-muted-foreground">Key Recommendations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {recommendations.map((rec, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm">
                          <span className="text-primary mt-0.5 flex-shrink-0">--</span>
                          <span className="leading-relaxed">{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
