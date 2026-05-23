import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-quartz.css'
import toast from 'react-hot-toast'
import { Download, Save, AlertCircle } from 'lucide-react'

export default function ExtractPage() {
  const router = useRouter()
  const { id } = router.query
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState<any>(null)
  const [rowData, setRowData] = useState<any[]>([])
  const [columnDefs, setColumnDefs] = useState<any[]>([])
  const [validationErrors, setValidationErrors] = useState<string[]>([])

  useEffect(() => {
    if (!id) return
    fetchExtractedData()
  }, [id])

  const fetchExtractedData = async () => {
    try {
      const response = await fetch(`/api/v1/documents/${id}`)
      const data = await response.json()
      setData(data)

      if (data.tables && data.tables.length > 0) {
        const table = data.tables[0]
        prepareGridData(table)
      }
    } catch (error) {
      toast.error('Failed to load extracted data')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const prepareGridData = (table: any) => {
    // Build column definitions
    const cols = [
      { field: 'rowName', headerName: 'Financial Metric', width: 200, editable: false }
    ]
    
    table.column_headers?.forEach((header: string) => {
      cols.push({
        field: header,
        headerName: header,
        width: 150,
        editable: true,
        cellDataType: 'number'
      })
    })

    setColumnDefs(cols)

    // Build row data
    const rows: any[] = []
    Object.entries(table.raw_data || {}).forEach(([rowName, values]: [string, any]) => {
      const row: any = { rowName }
      Object.entries(values).forEach(([year, value]: [string, any]) => {
        row[year] = value
      })
      rows.push(row)
    })

    setRowData(rows)
  }

  const onCellValueChanged = async (event: any) => {
    const { data, colDef, newValue } = event
    
    try {
      await fetch(`/api/v1/tables/${id}/cell/${data.rowName}/${colDef.field}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ value: newValue })
      })
      
      toast.success('Cell updated')
    } catch (error) {
      toast.error('Failed to update cell')
    }
  }

  const handleExport = async (format: 'excel' | 'pdf' | 'png' | 'csv') => {
    try {
      toast.loading(`Exporting as ${format.toUpperCase()}...`)
      const response = await fetch('/api/v1/exports/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          extraction_id: id,
          export_format: format
        })
      })

      if (!response.ok) throw new Error('Export failed')
      
      const result = await response.json()
      window.location.href = result.download_url
      toast.success(`Exported successfully!`)
    } catch (error) {
      toast.error('Export failed')
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          <p className="text-slate-600 dark:text-slate-400 mt-4">Loading extracted data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
            Extracted Financial Data
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Review, edit, and download your extracted financial table
          </p>
        </div>

        {/* Validation Errors */}
        {validationErrors.length > 0 && (
          <div className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6">
            <div className="flex gap-3">
              <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-red-900 dark:text-red-100">Validation Errors</h3>
                <ul className="text-sm text-red-800 dark:text-red-200 mt-2 list-disc list-inside">
                  {validationErrors.map((error, idx) => (
                    <li key={idx}>{error}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Controls */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => handleExport('excel')}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition"
          >
            <Download className="h-4 w-4" />
            Export Excel
          </button>
          <button
            onClick={() => handleExport('pdf')}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition"
          >
            <Download className="h-4 w-4" />
            Export PDF
          </button>
          <button
            onClick={() => handleExport('csv')}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
          <button className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded transition ml-auto">
            <Save className="h-4 w-4" />
            Save Changes
          </button>
        </div>

        {/* Data Grid */}
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow border border-slate-200 dark:border-slate-700 overflow-hidden">
          {rowData.length > 0 && columnDefs.length > 0 && (
            <div className="ag-theme-quartz dark:ag-theme-quartz-dark" style={{ height: '500px' }}>
              <AgGridReact
                rowData={rowData}
                columnDefs={columnDefs}
                onCellValueChanged={onCellValueChanged}
                defaultColDef={{
                  resizable: true,
                  sortable: true,
                  filter: true
                }}
              />
            </div>
          )}
        </div>

        {/* Confidence Scores */}
        {data?.ocr_confidence && (
          <div className="mt-6 bg-white dark:bg-slate-800 rounded-lg shadow border border-slate-200 dark:border-slate-700 p-6">
            <h3 className="text-lg font-semibold mb-4">OCR Confidence</h3>
            <div className="flex items-center gap-4">
              <div className="flex-1 h-4 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary-500 to-primary-600"
                  style={{ width: `${data.ocr_confidence * 100}%` }}
                />
              </div>
              <span className="text-lg font-bold text-primary-600">
                {(data.ocr_confidence * 100).toFixed(1)}%
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
