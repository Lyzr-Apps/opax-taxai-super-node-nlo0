'use client'

import React, { useRef } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { FiUpload, FiCheckCircle, FiAlertCircle } from 'react-icons/fi'
import { Loader2 } from 'lucide-react'

export interface InputFormData {
  salary: number
  section80c: number
  section80d: number
  nps: number
  healthInsurance: number
  riskAppetite: 'Low' | 'Medium' | 'High'
  salaryGrowth: number
  csvData: string
  csvFileName: string
}

interface InputPanelProps {
  formData: InputFormData
  setFormData: React.Dispatch<React.SetStateAction<InputFormData>>
  onAnalyze: () => void
  onFileUpload: (file: File) => void
  isAnalyzing: boolean
  uploadStatus: string
  isUploading: boolean
}

export default function InputPanel({
  formData,
  setFormData,
  onAnalyze,
  onFileUpload,
  isAnalyzing,
  uploadStatus,
  isUploading,
}: InputPanelProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file && file.name.endsWith('.csv')) {
      onFileUpload(file)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onFileUpload(file)
    }
  }

  const formatINR = (val: number) => {
    return val.toLocaleString('en-IN')
  }

  return (
    <div className="space-y-6">
      {/* CSV Upload Zone */}
      <Card className="border border-border bg-card/80 backdrop-blur-xl">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-serif tracking-wider uppercase text-muted-foreground">Bank Statement</CardTitle>
        </CardHeader>
        <CardContent>
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-border hover:border-primary/50 transition-colors cursor-pointer p-6 text-center"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv"
              onChange={handleFileChange}
              className="hidden"
            />
            {isUploading ? (
              <div className="flex flex-col items-center gap-2">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="text-xs text-muted-foreground tracking-wider">Uploading...</p>
              </div>
            ) : formData.csvFileName ? (
              <div className="flex flex-col items-center gap-2">
                <FiCheckCircle className="h-8 w-8 text-primary" />
                <p className="text-xs text-foreground tracking-wider">{formData.csvFileName}</p>
                <p className="text-xs text-muted-foreground">Click to replace</p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <FiUpload className="h-8 w-8 text-muted-foreground" />
                <p className="text-xs text-foreground tracking-wider">Drop CSV or click to upload</p>
                <p className="text-xs text-muted-foreground">Bank statement in CSV format</p>
              </div>
            )}
          </div>
          {uploadStatus && (
            <p className={`text-xs mt-2 tracking-wider ${uploadStatus.includes('Error') || uploadStatus.includes('fail') ? 'text-destructive' : 'text-primary'}`}>
              {uploadStatus}
            </p>
          )}
        </CardContent>
      </Card>

      {/* Income Details */}
      <Card className="border border-border bg-card/80 backdrop-blur-xl">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-serif tracking-wider uppercase text-muted-foreground">Income Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label className="text-xs tracking-wider uppercase text-muted-foreground">Annual Salary (INR)</Label>
            <Input
              type="number"
              placeholder="1200000"
              value={formData.salary || ''}
              onChange={(e) => setFormData(prev => ({ ...prev, salary: Number(e.target.value) || 0 }))}
              className="mt-1 bg-secondary/50 border-border font-mono"
            />
          </div>
          <div>
            <Label className="text-xs tracking-wider uppercase text-muted-foreground">Health Insurance Premium (INR)</Label>
            <Input
              type="number"
              placeholder="25000"
              value={formData.healthInsurance || ''}
              onChange={(e) => setFormData(prev => ({ ...prev, healthInsurance: Number(e.target.value) || 0 }))}
              className="mt-1 bg-secondary/50 border-border font-mono"
            />
          </div>
          <div>
            <Label className="text-xs tracking-wider uppercase text-muted-foreground">NPS Contribution (INR)</Label>
            <Input
              type="number"
              placeholder="20000"
              value={formData.nps || ''}
              onChange={(e) => setFormData(prev => ({ ...prev, nps: Number(e.target.value) || 0 }))}
              className="mt-1 bg-secondary/50 border-border font-mono"
            />
          </div>
        </CardContent>
      </Card>

      {/* Risk Appetite */}
      <Card className="border border-border bg-card/80 backdrop-blur-xl">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-serif tracking-wider uppercase text-muted-foreground">Risk Appetite</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-2">
            {(['Low', 'Medium', 'High'] as const).map((risk) => (
              <button
                key={risk}
                onClick={() => setFormData(prev => ({ ...prev, riskAppetite: risk }))}
                className={`p-3 border text-center text-xs tracking-wider uppercase transition-all ${formData.riskAppetite === risk ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-secondary/30 text-muted-foreground hover:border-primary/30'}`}
              >
                {risk}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Salary Growth */}
      <Card className="border border-border bg-card/80 backdrop-blur-xl">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-serif tracking-wider uppercase text-muted-foreground">Expected Salary Growth</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">0%</span>
            <Badge variant="outline" className="font-mono text-primary border-primary/30">{formData.salaryGrowth}%</Badge>
            <span className="text-xs text-muted-foreground">20%</span>
          </div>
          <Slider
            value={[formData.salaryGrowth]}
            onValueChange={(val) => setFormData(prev => ({ ...prev, salaryGrowth: val[0] }))}
            min={0}
            max={20}
            step={1}
          />
        </CardContent>
      </Card>

      {/* What-If Sliders */}
      <Card className="border border-border bg-card/80 backdrop-blur-xl">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-serif tracking-wider uppercase text-muted-foreground">What-If Analysis</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-xs tracking-wider text-muted-foreground">Section 80C</Label>
              <span className="text-xs font-mono text-primary">INR {formatINR(formData.section80c)}</span>
            </div>
            <Slider
              value={[formData.section80c]}
              onValueChange={(val) => setFormData(prev => ({ ...prev, section80c: val[0] }))}
              min={0}
              max={150000}
              step={5000}
            />
            <div className="flex justify-between mt-1">
              <span className="text-xs text-muted-foreground">0</span>
              <span className="text-xs text-muted-foreground">1,50,000</span>
            </div>
          </div>

          <Separator className="bg-border/50" />

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-xs tracking-wider text-muted-foreground">Section 80D</Label>
              <span className="text-xs font-mono text-primary">INR {formatINR(formData.section80d)}</span>
            </div>
            <Slider
              value={[formData.section80d]}
              onValueChange={(val) => setFormData(prev => ({ ...prev, section80d: val[0] }))}
              min={0}
              max={50000}
              step={2500}
            />
            <div className="flex justify-between mt-1">
              <span className="text-xs text-muted-foreground">0</span>
              <span className="text-xs text-muted-foreground">50,000</span>
            </div>
          </div>

          <Separator className="bg-border/50" />

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-xs tracking-wider text-muted-foreground">NPS Additional (80CCD)</Label>
              <span className="text-xs font-mono text-primary">INR {formatINR(formData.nps)}</span>
            </div>
            <Slider
              value={[formData.nps]}
              onValueChange={(val) => setFormData(prev => ({ ...prev, nps: val[0] }))}
              min={0}
              max={50000}
              step={2500}
            />
            <div className="flex justify-between mt-1">
              <span className="text-xs text-muted-foreground">0</span>
              <span className="text-xs text-muted-foreground">50,000</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Analyze Button */}
      <Button
        onClick={onAnalyze}
        disabled={isAnalyzing || !formData.salary}
        className="w-full h-14 text-sm font-serif tracking-widest uppercase bg-primary text-primary-foreground hover:bg-primary/90 transition-all"
      >
        {isAnalyzing ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Analyzing...
          </>
        ) : (
          'Analyze My Taxes'
        )}
      </Button>
    </div>
  )
}
