'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, CartesianGrid, Legend,
  AreaChart, Area,
  PieChart, Pie, Cell,
} from 'recharts'
import { FiAlertTriangle, FiTrendingUp, FiTarget, FiDollarSign, FiShield } from 'react-icons/fi'

// -- Types --
interface TaxEfficiencyScore {
  score?: number
  max_score?: number
  breakdown?: {
    section_80c_utilization?: number
    section_80d_utilization?: number
    regime_efficiency?: number
    diversification_index?: number
  }
  improvement_suggestion?: string
}

interface RegimeComparison {
  old_regime_tax?: number
  new_regime_tax?: number
  recommended_regime?: string
  savings_amount?: number
  old_regime_effective_rate?: number
  new_regime_effective_rate?: number
}

interface SpendingIntelligence {
  monthly_income?: number
  monthly_expenses?: number
  savings_rate?: number
  discretionary_spending_pct?: number
  monthly_surplus?: number
  investment_capacity?: string
  monthly_data?: Array<{ month?: string; income?: number; expenses?: number }>
}

interface SavingsGap {
  total_potential_deductions?: number
  current_deductions?: number
  gap_percentage?: number
  gaps?: Array<{ section?: string; limit?: number; utilized?: number; remaining?: number }>
}

interface MarchPanicAlert {
  is_active?: boolean
  severity?: string
  message?: string
  recommended_actions?: string[]
}

interface FutureProjection {
  year?: string
  projected_income?: number
  old_regime_tax?: number
  new_regime_tax?: number
  recommended_regime?: string
}

export interface TaxAnalysisData {
  tax_efficiency_score?: TaxEfficiencyScore
  regime_comparison?: RegimeComparison
  spending_intelligence?: SpendingIntelligence
  savings_gap?: SavingsGap
  march_panic_alert?: MarchPanicAlert
  future_projections?: FutureProjection[]
  tax_saved?: number
  roi_impact?: string
}

interface AnalyticsDashboardProps {
  data: TaxAnalysisData | null
  isLoading: boolean
  error: string | null
}

const GOLD = 'hsl(40, 50%, 55%)'
const GOLD_DIM = 'hsl(40, 30%, 40%)'
const CHARCOAL = 'hsl(30, 6%, 14%)'
const ACCENT_BLUE = 'hsl(200, 20%, 50%)'
const MUTED_GRAY = 'hsl(30, 8%, 55%)'

function formatINR(val?: number) {
  if (val === undefined || val === null) return '--'
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(val)
}

function renderMarkdown(text: string) {
  if (!text) return null
  return (
    <div className="space-y-1">
      {text.split('\n').map((line, i) => {
        if (line.startsWith('### ')) return <h4 key={i} className="font-semibold text-sm mt-2 mb-1">{line.slice(4)}</h4>
        if (line.startsWith('## ')) return <h3 key={i} className="font-semibold text-base mt-2 mb-1">{line.slice(3)}</h3>
        if (line.startsWith('# ')) return <h2 key={i} className="font-bold text-lg mt-3 mb-2">{line.slice(2)}</h2>
        if (line.startsWith('- ') || line.startsWith('* ')) return <li key={i} className="ml-4 list-disc text-sm">{line.slice(2)}</li>
        if (!line.trim()) return <div key={i} className="h-1" />
        return <p key={i} className="text-sm leading-relaxed">{line}</p>
      })}
    </div>
  )
}

export default function AnalyticsDashboard({ data, isLoading, error }: AnalyticsDashboardProps) {
  if (error) {
    return (
      <Card className="border border-destructive/30 bg-card/80 backdrop-blur-xl">
        <CardContent className="p-8 text-center">
          <FiAlertTriangle className="h-8 w-8 text-destructive mx-auto mb-3" />
          <p className="text-sm text-destructive tracking-wider">{error}</p>
        </CardContent>
      </Card>
    )
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="border border-border bg-card/80 backdrop-blur-xl">
            <CardContent className="p-6 space-y-4">
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (!data) {
    return (
      <Card className="border border-border bg-card/80 backdrop-blur-xl">
        <CardContent className="p-12 text-center">
          <FiTarget className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
          <h3 className="text-lg font-serif tracking-wider text-muted-foreground mb-2">Awaiting Analysis</h3>
          <p className="text-xs text-muted-foreground/60 tracking-wider max-w-sm mx-auto">
            Enter your financial details and click Analyze My Taxes to receive comprehensive tax optimization insights.
          </p>
        </CardContent>
      </Card>
    )
  }

  const effScore = data?.tax_efficiency_score
  const regime = data?.regime_comparison
  const spending = data?.spending_intelligence
  const savingsGap = data?.savings_gap
  const marchPanic = data?.march_panic_alert
  const projections = data?.future_projections
  const scoreVal = effScore?.score ?? 0
  const maxScore = effScore?.max_score ?? 100
  const scorePercent = maxScore > 0 ? (scoreVal / maxScore) * 100 : 0

  const regimeData = [
    { name: 'Old Regime', tax: regime?.old_regime_tax ?? 0, rate: regime?.old_regime_effective_rate ?? 0 },
    { name: 'New Regime', tax: regime?.new_regime_tax ?? 0, rate: regime?.new_regime_effective_rate ?? 0 },
  ]

  const monthlyData = Array.isArray(spending?.monthly_data) ? spending.monthly_data : []

  const gapItems = Array.isArray(savingsGap?.gaps) ? savingsGap.gaps : []

  const futureData = Array.isArray(projections) ? projections : []

  const gapChartData = gapItems.map((g) => ({
    name: g?.section ?? '',
    utilized: g?.utilized ?? 0,
    remaining: g?.remaining ?? 0,
    limit: g?.limit ?? 0,
  }))

  return (
    <ScrollArea className="h-full">
      <div className="space-y-6">
        {/* Tax Saved + ROI Impact Header */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card className="border border-primary/20 bg-card/80 backdrop-blur-xl">
            <CardContent className="p-6 text-center">
              <p className="text-xs tracking-widest uppercase text-muted-foreground mb-1">Tax Saved</p>
              <p className="text-3xl font-serif text-primary tracking-wider">
                <span className="text-lg mr-1">INR</span>{formatINR(data?.tax_saved)}
              </p>
            </CardContent>
          </Card>
          <Card className="border border-primary/20 bg-card/80 backdrop-blur-xl">
            <CardContent className="p-6 text-center">
              <p className="text-xs tracking-widest uppercase text-muted-foreground mb-1">ROI Impact</p>
              <p className="text-lg font-serif text-primary tracking-wider">{data?.roi_impact ?? '--'}</p>
            </CardContent>
          </Card>
        </div>

        {/* Tax Efficiency Score */}
        <Card className="border border-border bg-card/80 backdrop-blur-xl">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-serif tracking-wider uppercase text-muted-foreground flex items-center gap-2">
              <FiTarget className="h-4 w-4 text-primary" />
              Tax Efficiency Score
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-6">
              {/* SVG Circular Score */}
              <div className="relative w-28 h-28 flex-shrink-0">
                <svg viewBox="0 0 120 120" className="w-full h-full">
                  <circle cx="60" cy="60" r="50" fill="none" stroke="hsl(30, 6%, 20%)" strokeWidth="8" />
                  <circle
                    cx="60" cy="60" r="50" fill="none"
                    stroke={GOLD}
                    strokeWidth="8"
                    strokeLinecap="square"
                    strokeDasharray={`${scorePercent * 3.14} ${314 - scorePercent * 3.14}`}
                    strokeDashoffset="78.5"
                    className="transition-all duration-1000"
                  />
                  <text x="60" y="55" textAnchor="middle" fill={GOLD} fontSize="24" fontWeight="300" fontFamily="serif">{scoreVal}</text>
                  <text x="60" y="72" textAnchor="middle" fill={MUTED_GRAY} fontSize="10" fontFamily="serif">/ {maxScore}</text>
                </svg>
              </div>
              <div className="flex-1 space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground tracking-wider">80C Utilization</span>
                    <span className="font-mono text-primary">{effScore?.breakdown?.section_80c_utilization ?? 0}%</span>
                  </div>
                  <Progress value={effScore?.breakdown?.section_80c_utilization ?? 0} className="h-1.5" />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground tracking-wider">80D Utilization</span>
                    <span className="font-mono text-primary">{effScore?.breakdown?.section_80d_utilization ?? 0}%</span>
                  </div>
                  <Progress value={effScore?.breakdown?.section_80d_utilization ?? 0} className="h-1.5" />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground tracking-wider">Regime Efficiency</span>
                    <span className="font-mono text-primary">{effScore?.breakdown?.regime_efficiency ?? 0}%</span>
                  </div>
                  <Progress value={effScore?.breakdown?.regime_efficiency ?? 0} className="h-1.5" />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground tracking-wider">Diversification</span>
                    <span className="font-mono text-primary">{effScore?.breakdown?.diversification_index ?? 0}%</span>
                  </div>
                  <Progress value={effScore?.breakdown?.diversification_index ?? 0} className="h-1.5" />
                </div>
              </div>
            </div>
            {effScore?.improvement_suggestion && (
              <div className="bg-secondary/50 border border-border p-3">
                <p className="text-xs text-muted-foreground tracking-wider mb-1">Improvement Suggestion</p>
                {renderMarkdown(effScore.improvement_suggestion)}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Regime Comparison */}
        <Card className="border border-border bg-card/80 backdrop-blur-xl">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-serif tracking-wider uppercase text-muted-foreground flex items-center gap-2">
              <FiShield className="h-4 w-4 text-primary" />
              Regime Comparison
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={regimeData} layout="vertical" barCategoryGap="30%">
                  <XAxis type="number" tick={{ fill: MUTED_GRAY, fontSize: 10 }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
                  <YAxis type="category" dataKey="name" tick={{ fill: MUTED_GRAY, fontSize: 11 }} width={80} />
                  <Tooltip
                    contentStyle={{ backgroundColor: CHARCOAL, border: `1px solid ${GOLD_DIM}`, fontSize: 12 }}
                    formatter={(val: number) => [`INR ${formatINR(val)}`, 'Tax']}
                  />
                  <Bar dataKey="tax" fill={GOLD} radius={[0, 0, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-between mt-3">
              <div className="text-center">
                <p className="text-xs text-muted-foreground tracking-wider">Recommended</p>
                <Badge variant="outline" className="mt-1 border-primary/50 text-primary text-xs">{regime?.recommended_regime ?? '--'}</Badge>
              </div>
              <div className="text-center">
                <p className="text-xs text-muted-foreground tracking-wider">Savings</p>
                <p className="text-sm font-mono text-primary">INR {formatINR(regime?.savings_amount)}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-muted-foreground tracking-wider">Old Rate</p>
                <p className="text-sm font-mono">{regime?.old_regime_effective_rate ?? '--'}%</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-muted-foreground tracking-wider">New Rate</p>
                <p className="text-sm font-mono">{regime?.new_regime_effective_rate ?? '--'}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Spending Intelligence */}
        <Card className="border border-border bg-card/80 backdrop-blur-xl">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-serif tracking-wider uppercase text-muted-foreground flex items-center gap-2">
              <FiDollarSign className="h-4 w-4 text-primary" />
              Spending Intelligence
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-secondary/30 border border-border p-3 text-center">
                <p className="text-xs text-muted-foreground tracking-wider mb-1">Income</p>
                <p className="text-sm font-mono text-foreground">INR {formatINR(spending?.monthly_income)}</p>
              </div>
              <div className="bg-secondary/30 border border-border p-3 text-center">
                <p className="text-xs text-muted-foreground tracking-wider mb-1">Expenses</p>
                <p className="text-sm font-mono text-foreground">INR {formatINR(spending?.monthly_expenses)}</p>
              </div>
              <div className="bg-secondary/30 border border-border p-3 text-center">
                <p className="text-xs text-muted-foreground tracking-wider mb-1">Savings Rate</p>
                <p className="text-sm font-mono text-primary">{spending?.savings_rate ?? '--'}%</p>
              </div>
              <div className="bg-secondary/30 border border-border p-3 text-center">
                <p className="text-xs text-muted-foreground tracking-wider mb-1">Surplus</p>
                <p className="text-sm font-mono text-primary">INR {formatINR(spending?.monthly_surplus)}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-secondary/30 border border-border p-3 text-center">
                <p className="text-xs text-muted-foreground tracking-wider mb-1">Discretionary %</p>
                <p className="text-sm font-mono">{spending?.discretionary_spending_pct ?? '--'}%</p>
              </div>
              <div className="bg-secondary/30 border border-border p-3 text-center">
                <p className="text-xs text-muted-foreground tracking-wider mb-1">Investment Capacity</p>
                <p className="text-xs">{spending?.investment_capacity ?? '--'}</p>
              </div>
            </div>
            {monthlyData.length > 0 && (
              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(30, 6%, 18%)" />
                    <XAxis dataKey="month" tick={{ fill: MUTED_GRAY, fontSize: 10 }} />
                    <YAxis tick={{ fill: MUTED_GRAY, fontSize: 10 }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
                    <Tooltip contentStyle={{ backgroundColor: CHARCOAL, border: `1px solid ${GOLD_DIM}`, fontSize: 12 }} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Line type="monotone" dataKey="income" stroke={GOLD} strokeWidth={2} dot={false} name="Income" />
                    <Line type="monotone" dataKey="expenses" stroke={ACCENT_BLUE} strokeWidth={2} dot={false} name="Expenses" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Savings Gap Analysis */}
        <Card className="border border-border bg-card/80 backdrop-blur-xl">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-serif tracking-wider uppercase text-muted-foreground flex items-center gap-2">
              <FiTrendingUp className="h-4 w-4 text-primary" />
              Savings Gap Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground tracking-wider">Deduction Utilization</span>
                  <span className="font-mono text-primary">{(100 - (savingsGap?.gap_percentage ?? 0)).toFixed(0)}%</span>
                </div>
                <Progress value={100 - (savingsGap?.gap_percentage ?? 0)} className="h-2" />
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Gap</p>
                <p className="text-sm font-mono text-destructive">{savingsGap?.gap_percentage ?? 0}%</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-secondary/30 border border-border p-3 text-center">
                <p className="text-xs text-muted-foreground tracking-wider mb-1">Potential</p>
                <p className="text-sm font-mono">INR {formatINR(savingsGap?.total_potential_deductions)}</p>
              </div>
              <div className="bg-secondary/30 border border-border p-3 text-center">
                <p className="text-xs text-muted-foreground tracking-wider mb-1">Current</p>
                <p className="text-sm font-mono">INR {formatINR(savingsGap?.current_deductions)}</p>
              </div>
            </div>
            {gapChartData.length > 0 && (
              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={gapChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(30, 6%, 18%)" />
                    <XAxis dataKey="name" tick={{ fill: MUTED_GRAY, fontSize: 9 }} />
                    <YAxis tick={{ fill: MUTED_GRAY, fontSize: 10 }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
                    <Tooltip contentStyle={{ backgroundColor: CHARCOAL, border: `1px solid ${GOLD_DIM}`, fontSize: 12 }} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="utilized" stackId="a" fill={GOLD} name="Utilized" />
                    <Bar dataKey="remaining" stackId="a" fill="hsl(30, 6%, 25%)" name="Remaining" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
            {gapItems.length > 0 && (
              <div className="space-y-2">
                {gapItems.map((gap, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-secondary/20 border border-border p-2">
                    <span className="text-xs font-mono">{gap?.section ?? ''}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-muted-foreground">Used: INR {formatINR(gap?.utilized)}</span>
                      <span className="text-xs text-muted-foreground">/</span>
                      <span className="text-xs text-muted-foreground">Limit: INR {formatINR(gap?.limit)}</span>
                      <Badge variant="outline" className="text-xs border-destructive/30 text-destructive">-INR {formatINR(gap?.remaining)}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* March Panic Alert */}
        {marchPanic?.is_active && (
          <Card className="border border-destructive/40 bg-destructive/5 backdrop-blur-xl shadow-lg shadow-destructive/10">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-serif tracking-wider uppercase text-destructive flex items-center gap-2">
                <FiAlertTriangle className="h-4 w-4" />
                March Panic Alert
                {marchPanic?.severity && (
                  <Badge variant="destructive" className="ml-2 text-xs uppercase">{marchPanic.severity}</Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {marchPanic?.message && (
                <p className="text-sm text-foreground">{marchPanic.message}</p>
              )}
              {Array.isArray(marchPanic?.recommended_actions) && marchPanic.recommended_actions.length > 0 && (
                <div>
                  <p className="text-xs tracking-wider uppercase text-muted-foreground mb-2">Recommended Actions</p>
                  <ul className="space-y-1">
                    {marchPanic.recommended_actions.map((action, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <span className="text-destructive mt-0.5">--</span>
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Future Projections */}
        {futureData.length > 0 && (
          <Card className="border border-border bg-card/80 backdrop-blur-xl">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-serif tracking-wider uppercase text-muted-foreground flex items-center gap-2">
                <FiTrendingUp className="h-4 w-4 text-primary" />
                Future Tax Projections
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={futureData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(30, 6%, 18%)" />
                    <XAxis dataKey="year" tick={{ fill: MUTED_GRAY, fontSize: 10 }} />
                    <YAxis tick={{ fill: MUTED_GRAY, fontSize: 10 }} tickFormatter={(v) => `${(v / 100000).toFixed(1)}L`} />
                    <Tooltip contentStyle={{ backgroundColor: CHARCOAL, border: `1px solid ${GOLD_DIM}`, fontSize: 12 }} formatter={(val: number) => [`INR ${formatINR(val)}`]} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Area type="monotone" dataKey="projected_income" fill="hsl(40, 50%, 55%, 0.15)" stroke={GOLD} strokeWidth={2} name="Income" />
                    <Area type="monotone" dataKey="old_regime_tax" fill="hsl(200, 20%, 50%, 0.1)" stroke={ACCENT_BLUE} strokeWidth={1.5} name="Old Regime Tax" />
                    <Area type="monotone" dataKey="new_regime_tax" fill="hsl(30, 30%, 45%, 0.1)" stroke={GOLD_DIM} strokeWidth={1.5} name="New Regime Tax" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-3 space-y-1">
                {futureData.map((proj, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs bg-secondary/20 border border-border p-2">
                    <span className="font-mono">{proj?.year ?? ''}</span>
                    <span className="text-muted-foreground">Income: INR {formatINR(proj?.projected_income)}</span>
                    <Badge variant="outline" className="text-xs border-primary/30 text-primary">{proj?.recommended_regime ?? '--'}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </ScrollArea>
  )
}
