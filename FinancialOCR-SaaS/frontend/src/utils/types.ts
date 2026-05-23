// TypeScript utilities and types
export type DocumentStatus = 'pending' | 'processing' | 'completed' | 'failed'
export type ExportFormat = 'excel' | 'pdf' | 'csv' | 'png'
export type UserRole = 'admin' | 'user' | 'viewer'
export type PlanType = 'free' | 'starter' | 'pro' | 'enterprise'

export interface Document {
  id: string
  filename: string
  size: number
  uploadedAt: string
  status: DocumentStatus
  confidence?: number
  tables?: number
}

export interface Extraction {
  id: string
  documentId: string
  tables: Table[]
  confidence: number
  processedAt: string
}

export interface Table {
  id: string
  rows: Row[]
  columns: string[]
  confidence: number
}

export interface Row {
  id: string
  values: Cell[]
}

export interface Cell {
  value: string
  confidence: number
}

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  plan: PlanType
  createdAt: string
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
  error?: string
}

// Utility functions
export const formatBytes = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
}

export const formatDate = (date: string | Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date))
}

export const formatPercent = (value: number): string => {
  return (value * 100).toFixed(1) + '%'
}

export const cn = (...classes: (string | undefined | null | false)[]): string => {
  return classes.filter(Boolean).join(' ')
}
