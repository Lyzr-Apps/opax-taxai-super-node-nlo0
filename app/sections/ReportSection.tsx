'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import { FiDownload, FiFileText, FiLock } from 'react-icons/fi'
import { Loader2 } from 'lucide-react'

interface IncomeAnalysis {
  annual_salary?: number
  other_income?: number
  total_taxable_income?: number
  effective_tax_rate?: number
}

interface DeductionItem {
  section?: string
  limit?: number
  utilized?: number
  gap?: number
  utilization_rate?: number
}

interface RegimeComp {
  old_regime_tax?: number
  new_regime_tax?: number
  recommended?: string
  potential_savings?: number
  analysis?: string
}

interface SpendingSummary {
  monthly_income?: number
  monthly_expenses?: number
  savings_rate?: number
  monthly_surplus?: number
  assessment?: string
}

export interface ReportData {
  report_title?: string
  generated_date?: string
  executive_summary?: string
  income_analysis?: IncomeAnalysis
  deduction_analysis?: DeductionItem[]
  regime_comparison?: RegimeComp
  spending_summary?: SpendingSummary
  strategy_summary?: string
  key_recommendations?: string[]
  disclaimer?: string
}

interface ReportSectionProps {
  data: ReportData | null
  pdfUrl: string | null
  isLoading: boolean
  error: string | null
  onGenerate: () => void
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
        if (line.startsWith('### ')) return <h4 key={i} className="font-semibold text-sm mt-2 mb-1">{line.slice(4)}</h4>
        if (line.startsWith('## ')) return <h3 key={i} className="font-semibold text-base mt-2 mb-1">{line.slice(3)}</h3>
        if (line.startsWith('- ') || line.startsWith('* ')) return <li key={i} className="ml-4 list-disc text-sm">{line.slice(2)}</li>
        if (!line.trim()) return <div key={i} className="h-1" />
        return <p key={i} className="text-sm leading-relaxed">{line}</p>
      })}
    </div>
  )
}

export default function ReportSection({ data, pdfUrl, isLoading, error, onGenerate, hasAnalysis }: ReportSectionProps) {
  const deductions = Array.isArray(data?.deduction_analysis) ? data.deduction_analysis : []
  const recommendations = Array.isArray(data?.key_recommendations) ? data.key_recommendations : []

  return (
    <>
      {/* Report Generation Section */}
      <section className="py-16" id="report">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-xs tracking-widest uppercase text-primary mb-2">Report</p>
            <h2 className="text-2xl sm:text-3xl font-serif tracking-wider text-foreground">OPAX Financial Report</h2>
            <Separator className="w-24 mx-auto mt-4 bg-primary/30" />
          </div>

          {error && (
            <Card className="border border-destructive/30 bg-card/80 backdrop-blur-xl mb-6">
              <CardContent className="p-6 text-center">
                <p className="text-sm text-destructive tracking-wider">{error}</p>
              </CardContent>
            </Card>
          )}

          <Card className="border border-border bg-card/80 backdrop-blur-xl">
            <CardContent className="p-8 text-center">
              <FiFileText className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-lg font-serif tracking-wider text-foreground mb-2">Generate Comprehensive Report</h3>
              <p className="text-xs text-muted-foreground tracking-wider max-w-md mx-auto mb-6">
                Compile your tax analysis, strategy blueprint, and recommendations into a downloadable PDF report.
              </p>
              <div className="flex items-center justify-center gap-4">
                <Button
                  onClick={onGenerate}
                  disabled={!hasAnalysis || isLoading}
                  className="font-serif tracking-widest uppercase bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <FiFileText className="mr-2 h-4 w-4" />
                      Generate Report
                    </>
                  )}
                </Button>

                {data && (
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="font-serif tracking-widest uppercase border-border text-muted-foreground hover:text-primary hover:border-primary/50">
                        Preview Report
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[80vh] bg-card border-border">
                      <DialogHeader>
                        <DialogTitle className="font-serif tracking-wider">{data?.report_title ?? 'OPAX Report'}</DialogTitle>
                        {data?.generated_date && (
                          <p className="text-xs text-muted-foreground tracking-wider">{data.generated_date}</p>
                        )}
                      </DialogHeader>
                      <ScrollArea className="max-h-[60vh] pr-4">
                        <div className="space-y-6">
                          {/* Executive Summary */}
                          {data?.executive_summary && (
                            <div>
                              <h4 className="text-sm font-serif tracking-wider uppercase text-primary mb-2">Executive Summary</h4>
                              {renderMarkdown(data.executive_summary)}
                            </div>
                          )}

                          <Separator className="bg-border/50" />

                          {/* Income Analysis */}
                          {data?.income_analysis && (
                            <div>
                              <h4 className="text-sm font-serif tracking-wider uppercase text-primary mb-2">Income Analysis</h4>
                              <div className="grid grid-cols-2 gap-2">
                                <div className="bg-secondary/30 border border-border p-2">
                                  <p className="text-xs text-muted-foreground">Annual Salary</p>
                                  <p className="text-sm font-mono">INR {formatINR(data.income_analysis?.annual_salary)}</p>
                                </div>
                                <div className="bg-secondary/30 border border-border p-2">
                                  <p className="text-xs text-muted-foreground">Other Income</p>
                                  <p className="text-sm font-mono">INR {formatINR(data.income_analysis?.other_income)}</p>
                                </div>
                                <div className="bg-secondary/30 border border-border p-2">
                                  <p className="text-xs text-muted-foreground">Total Taxable</p>
                                  <p className="text-sm font-mono">INR {formatINR(data.income_analysis?.total_taxable_income)}</p>
                                </div>
                                <div className="bg-secondary/30 border border-border p-2">
                                  <p className="text-xs text-muted-foreground">Effective Rate</p>
                                  <p className="text-sm font-mono">{data.income_analysis?.effective_tax_rate ?? '--'}%</p>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Deduction Analysis */}
                          {deductions.length > 0 && (
                            <div>
                              <h4 className="text-sm font-serif tracking-wider uppercase text-primary mb-2">Deduction Analysis</h4>
                              <div className="space-y-2">
                                {deductions.map((d, idx) => (
                                  <div key={idx} className="flex items-center justify-between bg-secondary/20 border border-border p-2 text-xs">
                                    <span className="font-mono">{d?.section ?? ''}</span>
                                    <span className="text-muted-foreground">Used: INR {formatINR(d?.utilized)} / INR {formatINR(d?.limit)}</span>
                                    <span className="text-destructive">Gap: INR {formatINR(d?.gap)}</span>
                                    <Badge variant="outline" className="text-xs border-primary/30 text-primary">{d?.utilization_rate ?? 0}%</Badge>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Regime Comparison */}
                          {data?.regime_comparison && (
                            <div>
                              <h4 className="text-sm font-serif tracking-wider uppercase text-primary mb-2">Regime Comparison</h4>
                              <div className="grid grid-cols-2 gap-2 mb-2">
                                <div className="bg-secondary/30 border border-border p-2">
                                  <p className="text-xs text-muted-foreground">Old Regime</p>
                                  <p className="text-sm font-mono">INR {formatINR(data.regime_comparison?.old_regime_tax)}</p>
                                </div>
                                <div className="bg-secondary/30 border border-border p-2">
                                  <p className="text-xs text-muted-foreground">New Regime</p>
                                  <p className="text-sm font-mono">INR {formatINR(data.regime_comparison?.new_regime_tax)}</p>
                                </div>
                              </div>
                              <p className="text-xs text-muted-foreground">Recommended: <span className="text-primary">{data.regime_comparison?.recommended ?? '--'}</span></p>
                              <p className="text-xs text-muted-foreground">Savings: <span className="text-primary font-mono">INR {formatINR(data.regime_comparison?.potential_savings)}</span></p>
                              {data.regime_comparison?.analysis && (
                                <div className="mt-2">{renderMarkdown(data.regime_comparison.analysis)}</div>
                              )}
                            </div>
                          )}

                          {/* Spending Summary */}
                          {data?.spending_summary && (
                            <div>
                              <h4 className="text-sm font-serif tracking-wider uppercase text-primary mb-2">Spending Summary</h4>
                              <div className="grid grid-cols-2 gap-2">
                                <div className="bg-secondary/30 border border-border p-2">
                                  <p className="text-xs text-muted-foreground">Monthly Income</p>
                                  <p className="text-sm font-mono">INR {formatINR(data.spending_summary?.monthly_income)}</p>
                                </div>
                                <div className="bg-secondary/30 border border-border p-2">
                                  <p className="text-xs text-muted-foreground">Monthly Expenses</p>
                                  <p className="text-sm font-mono">INR {formatINR(data.spending_summary?.monthly_expenses)}</p>
                                </div>
                                <div className="bg-secondary/30 border border-border p-2">
                                  <p className="text-xs text-muted-foreground">Savings Rate</p>
                                  <p className="text-sm font-mono">{data.spending_summary?.savings_rate ?? '--'}%</p>
                                </div>
                                <div className="bg-secondary/30 border border-border p-2">
                                  <p className="text-xs text-muted-foreground">Monthly Surplus</p>
                                  <p className="text-sm font-mono">INR {formatINR(data.spending_summary?.monthly_surplus)}</p>
                                </div>
                              </div>
                              {data.spending_summary?.assessment && (
                                <div className="mt-2">{renderMarkdown(data.spending_summary.assessment)}</div>
                              )}
                            </div>
                          )}

                          {/* Strategy Summary */}
                          {data?.strategy_summary && (
                            <div>
                              <h4 className="text-sm font-serif tracking-wider uppercase text-primary mb-2">Strategy Summary</h4>
                              {renderMarkdown(data.strategy_summary)}
                            </div>
                          )}

                          {/* Recommendations */}
                          {recommendations.length > 0 && (
                            <div>
                              <h4 className="text-sm font-serif tracking-wider uppercase text-primary mb-2">Key Recommendations</h4>
                              <ul className="space-y-1">
                                {recommendations.map((rec, idx) => (
                                  <li key={idx} className="flex items-start gap-2 text-sm">
                                    <span className="text-primary flex-shrink-0">--</span>
                                    <span className="leading-relaxed">{rec}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* Disclaimer */}
                          {data?.disclaimer && (
                            <div className="bg-secondary/20 border border-border p-3">
                              <p className="text-xs text-muted-foreground italic">{data.disclaimer}</p>
                            </div>
                          )}
                        </div>
                      </ScrollArea>
                    </DialogContent>
                  </Dialog>
                )}

                {pdfUrl && (
                  <a href={pdfUrl} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="font-serif tracking-widest uppercase border-primary/30 text-primary hover:bg-primary/10">
                      <FiDownload className="mr-2 h-4 w-4" />
                      Download PDF
                    </Button>
                  </a>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <FiLock className="h-3 w-3 text-primary" />
              <span className="text-xs tracking-widest uppercase text-muted-foreground">Privacy-First</span>
            </div>
            <p className="text-xs text-muted-foreground tracking-wider">
              OPAX -- OpenTax AI -- Your data stays yours.
            </p>
            <p className="text-xs text-muted-foreground tracking-wider">Open-source powered</p>
          </div>
        </div>
      </footer>
    </>
  )
}
