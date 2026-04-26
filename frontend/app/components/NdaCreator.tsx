'use client'

import { useState, useCallback } from 'react'
import { NDAFields } from '@/lib/api'
import ChatPanel from './ChatPanel'
import DocumentPreview from './DocumentPreview'

export interface NDAFormData {
  purpose: string
  effectiveDate: string
  mndaTermType: 'expires' | 'until_terminated'
  mndaTermYears: string
  confidentialityType: 'years' | 'perpetuity'
  confidentialityYears: string
  governingLaw: string
  jurisdiction: string
  modifications: string
  party1Company: string
  party1Name: string
  party1Title: string
  party1Address: string
  party2Company: string
  party2Name: string
  party2Title: string
  party2Address: string
}

const todayISO = new Date().toISOString().split('T')[0]

const defaults: NDAFormData = {
  purpose: 'Evaluating whether to enter into a business relationship with the other party.',
  effectiveDate: todayISO,
  mndaTermType: 'expires',
  mndaTermYears: '1',
  confidentialityType: 'years',
  confidentialityYears: '1',
  governingLaw: '',
  jurisdiction: '',
  modifications: '',
  party1Company: '',
  party1Name: '',
  party1Title: '',
  party1Address: '',
  party2Company: '',
  party2Name: '',
  party2Title: '',
  party2Address: '',
}

const inputCls =
  'rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 shadow-sm placeholder:text-slate-300 focus:outline-none focus:ring-2 transition'
const textareaCls = inputCls + ' resize-none'

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold uppercase tracking-wide" style={{ color: '#032147' }}>
        {label}
      </label>
      {hint && <p className="text-xs text-slate-400">{hint}</p>}
      {children}
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <div className="bg-slate-50 border-b border-slate-200 px-4 py-2.5">
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500">{title}</h2>
      </div>
      <div className="p-4 flex flex-col gap-4">{children}</div>
    </div>
  )
}

export default function NdaCreator() {
  const [d, setD] = useState<NDAFormData>(defaults)
  const [showForm, setShowForm] = useState(false)

  function set<K extends keyof NDAFormData>(key: K, value: NDAFormData[K]) {
    setD((prev) => ({ ...prev, [key]: value }))
  }

  const handleFieldsUpdate = useCallback((fields: NDAFields) => {
    setD((prev) => {
      const n = { ...prev }
      if (fields.purpose != null) n.purpose = fields.purpose
      if (fields.effectiveDate != null) n.effectiveDate = fields.effectiveDate
      if (fields.mndaTermType != null) n.mndaTermType = fields.mndaTermType
      if (fields.mndaTermYears != null) n.mndaTermYears = fields.mndaTermYears
      if (fields.confidentialityType != null) n.confidentialityType = fields.confidentialityType
      if (fields.confidentialityYears != null) n.confidentialityYears = fields.confidentialityYears
      if (fields.governingLaw != null) n.governingLaw = fields.governingLaw
      if (fields.jurisdiction != null) n.jurisdiction = fields.jurisdiction
      if (fields.modifications != null) n.modifications = fields.modifications
      if (fields.party1Company != null) n.party1Company = fields.party1Company
      if (fields.party1Name != null) n.party1Name = fields.party1Name
      if (fields.party1Title != null) n.party1Title = fields.party1Title
      if (fields.party1Address != null) n.party1Address = fields.party1Address
      if (fields.party2Company != null) n.party2Company = fields.party2Company
      if (fields.party2Name != null) n.party2Name = fields.party2Name
      if (fields.party2Title != null) n.party2Title = fields.party2Title
      if (fields.party2Address != null) n.party2Address = fields.party2Address
      return n
    })
  }, [])

  return (
    <div className="flex flex-col h-full" style={{ fontFamily: 'var(--font-geist), system-ui, sans-serif' }}>

      {/* Header */}
      <header className="no-print flex items-center justify-between px-6 py-3 border-b border-slate-200 shadow-sm flex-shrink-0 z-10" style={{ backgroundColor: '#032147' }}>
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg text-white text-sm font-bold" style={{ backgroundColor: '#209dd7' }}>
            N
          </div>
          <div>
            <h1 className="text-sm font-bold text-white leading-none">Mutual NDA Creator</h1>
            <p className="text-[11px] mt-0.5" style={{ color: '#ecad0a' }}>
              Powered by Common Paper Standard Terms v1.0
            </p>
          </div>
        </div>
        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90 active:opacity-75"
          style={{ backgroundColor: '#753991' }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
            <path fillRule="evenodd" d="M10 3a.75.75 0 01.75.75v7.44l2.47-2.47a.75.75 0 111.06 1.06l-3.75 3.75a.75.75 0 01-1.06 0L5.72 9.78a.75.75 0 111.06-1.06l2.47 2.47V3.75A.75.75 0 0110 3zM3.75 15a.75.75 0 000 1.5h12.5a.75.75 0 000-1.5H3.75z" clipRule="evenodd" />
          </svg>
          Download PDF
        </button>
      </header>

      {/* Two-panel layout */}
      <div className="flex flex-1 overflow-hidden">

        {/* Left: Chat + collapsible form */}
        <aside className="no-print w-[420px] flex-shrink-0 flex flex-col overflow-hidden bg-slate-50 border-r border-slate-200">

          {/* Chat takes up available space */}
          <div className="flex-1 overflow-hidden flex flex-col min-h-0">
            <ChatPanel
              onFieldsUpdate={handleFieldsUpdate}
              showForm={showForm}
              onToggleForm={() => setShowForm((v) => !v)}
            />
          </div>

          {/* Collapsible form fields */}
          {showForm && (
            <div className="flex-shrink-0 max-h-[45%] overflow-y-auto border-t border-slate-200 p-4 flex flex-col gap-4 bg-white">
              <p className="text-xs text-slate-400">
                Edit fields directly — changes appear in the document preview immediately.
              </p>

              <Section title="Agreement Details">
                <Field label="Purpose" hint="How Confidential Information may be used">
                  <textarea className={textareaCls} rows={3} value={d.purpose} onChange={(e) => set('purpose', e.target.value)} />
                </Field>
                <Field label="Effective Date">
                  <input type="date" className={inputCls} value={d.effectiveDate} onChange={(e) => set('effectiveDate', e.target.value)} />
                </Field>
                <Field label="MNDA Term" hint="How long this agreement lasts">
                  <div className="flex flex-col gap-2">
                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                      <input type="radio" name="mndaTerm" checked={d.mndaTermType === 'expires'} onChange={() => set('mndaTermType', 'expires')} className="accent-[#209dd7]" />
                      Expires after
                      <input type="number" min={1} className={`${inputCls} w-16 py-1`} value={d.mndaTermYears} disabled={d.mndaTermType !== 'expires'} onChange={(e) => set('mndaTermYears', e.target.value)} />
                      year(s)
                    </label>
                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                      <input type="radio" name="mndaTerm" checked={d.mndaTermType === 'until_terminated'} onChange={() => set('mndaTermType', 'until_terminated')} className="accent-[#209dd7]" />
                      Until terminated
                    </label>
                  </div>
                </Field>
                <Field label="Term of Confidentiality" hint="How long Confidential Information is protected">
                  <div className="flex flex-col gap-2">
                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                      <input type="radio" name="confTerm" checked={d.confidentialityType === 'years'} onChange={() => set('confidentialityType', 'years')} className="accent-[#209dd7]" />
                      <input type="number" min={1} className={`${inputCls} w-16 py-1`} value={d.confidentialityYears} disabled={d.confidentialityType !== 'years'} onChange={(e) => set('confidentialityYears', e.target.value)} />
                      year(s) from Effective Date
                    </label>
                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                      <input type="radio" name="confTerm" checked={d.confidentialityType === 'perpetuity'} onChange={() => set('confidentialityType', 'perpetuity')} className="accent-[#209dd7]" />
                      In perpetuity
                    </label>
                  </div>
                </Field>
                <Field label="Governing Law" hint="State whose laws govern this agreement">
                  <input type="text" className={inputCls} placeholder="e.g. Delaware" value={d.governingLaw} onChange={(e) => set('governingLaw', e.target.value)} />
                </Field>
                <Field label="Jurisdiction" hint="Courts with exclusive jurisdiction">
                  <input type="text" className={inputCls} placeholder="e.g. New Castle County, DE" value={d.jurisdiction} onChange={(e) => set('jurisdiction', e.target.value)} />
                </Field>
                <Field label="MNDA Modifications" hint="Optional — list any changes to the Standard Terms">
                  <textarea className={textareaCls} rows={3} placeholder="None" value={d.modifications} onChange={(e) => set('modifications', e.target.value)} />
                </Field>
              </Section>

              <Section title="Party 1">
                <Field label="Company">
                  <input type="text" className={inputCls} placeholder="Acme Corp" value={d.party1Company} onChange={(e) => set('party1Company', e.target.value)} />
                </Field>
                <Field label="Signatory Name">
                  <input type="text" className={inputCls} placeholder="Jane Smith" value={d.party1Name} onChange={(e) => set('party1Name', e.target.value)} />
                </Field>
                <Field label="Title">
                  <input type="text" className={inputCls} placeholder="CEO" value={d.party1Title} onChange={(e) => set('party1Title', e.target.value)} />
                </Field>
                <Field label="Notice Address" hint="Email or postal address">
                  <textarea className={textareaCls} rows={2} placeholder="legal@acmecorp.com" value={d.party1Address} onChange={(e) => set('party1Address', e.target.value)} />
                </Field>
              </Section>

              <Section title="Party 2">
                <Field label="Company">
                  <input type="text" className={inputCls} placeholder="Globex Inc" value={d.party2Company} onChange={(e) => set('party2Company', e.target.value)} />
                </Field>
                <Field label="Signatory Name">
                  <input type="text" className={inputCls} placeholder="John Doe" value={d.party2Name} onChange={(e) => set('party2Name', e.target.value)} />
                </Field>
                <Field label="Title">
                  <input type="text" className={inputCls} placeholder="General Counsel" value={d.party2Title} onChange={(e) => set('party2Title', e.target.value)} />
                </Field>
                <Field label="Notice Address" hint="Email or postal address">
                  <textarea className={textareaCls} rows={2} placeholder="legal@globex.com" value={d.party2Address} onChange={(e) => set('party2Address', e.target.value)} />
                </Field>
              </Section>
            </div>
          )}
        </aside>

        {/* Right: Document Preview */}
        <main className="print-panel flex-1 overflow-y-auto bg-slate-100 p-8">
          <div className="max-w-[780px] mx-auto">
            <DocumentPreview d={d} />
          </div>
        </main>
      </div>
    </div>
  )
}
