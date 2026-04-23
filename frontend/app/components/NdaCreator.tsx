'use client'

import { useState } from 'react'

interface FormData {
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

const defaults: FormData = {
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

function formatDate(iso: string) {
  if (!iso) return '[Effective Date]'
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function Field({
  label,
  hint,
  children,
}: {
  label: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
        {label}
      </label>
      {hint && <p className="text-xs text-slate-400">{hint}</p>}
      {children}
    </div>
  )
}

const inputCls =
  'rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 shadow-sm placeholder:text-slate-300 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition'
const textareaCls = inputCls + ' resize-none'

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

function DocumentPreview({ d }: { d: FormData }) {
  const mndaTerm =
    d.mndaTermType === 'expires'
      ? `Expires ${d.mndaTermYears || 'N'} year(s) from Effective Date.`
      : 'Continues until terminated in accordance with the terms of the MNDA.'

  const confTerm =
    d.confidentialityType === 'years'
      ? `${d.confidentialityYears || 'N'} year(s) from Effective Date, but in the case of trade secrets until Confidential Information is no longer considered a trade secret under applicable laws.`
      : 'In perpetuity.'

  return (
    <div className="print-document bg-white rounded-xl shadow-lg p-10 min-h-full font-serif text-[13.5px] leading-[1.75] text-slate-900">

      {/* ── Cover Page ─────────────────────────────────────────── */}
      <h1 className="text-[22px] font-bold text-center tracking-tight mb-1">
        Mutual Non-Disclosure Agreement
      </h1>
      <p className="text-center text-xs text-slate-400 mb-8">
        Common Paper Mutual NDA Standard Terms Version 1.0
      </p>

      <div className="border border-slate-200 rounded-lg p-4 text-xs text-slate-500 mb-8 leading-relaxed">
        <strong className="text-slate-600">HOW TO USE THIS AGREEMENT</strong>
        <br />
        This MNDA consists of: (1) this Cover Page and (2) the Common Paper Mutual NDA
        Standard Terms Version 1.0, identical to those posted at commonpaper.com/standards/mutual-nda/1.0.
        Any modifications of the Standard Terms should be made on the Cover Page, which will
        control over conflicts with the Standard Terms.
      </div>

      <CoverRow label="Purpose" hint="How Confidential Information may be used">
        <p>{d.purpose || <em className="text-slate-400">[Purpose]</em>}</p>
      </CoverRow>

      <CoverRow label="Effective Date">
        <p>{formatDate(d.effectiveDate)}</p>
      </CoverRow>

      <CoverRow label="MNDA Term" hint="The length of this MNDA">
        <CheckRow checked={d.mndaTermType === 'expires'}>
          Expires {d.mndaTermType === 'expires' ? `${d.mndaTermYears || 'N'} year(s)` : 'N year(s)'} from Effective Date.
        </CheckRow>
        <CheckRow checked={d.mndaTermType === 'until_terminated'}>
          Continues until terminated in accordance with the terms of the MNDA.
        </CheckRow>
      </CoverRow>

      <CoverRow label="Term of Confidentiality" hint="How long Confidential Information is protected">
        <CheckRow checked={d.confidentialityType === 'years'}>
          {d.confidentialityType === 'years' ? `${d.confidentialityYears || 'N'} year(s)` : 'N year(s)'} from Effective Date, but in the case of trade secrets until Confidential Information is no longer considered a trade secret under applicable laws.
        </CheckRow>
        <CheckRow checked={d.confidentialityType === 'perpetuity'}>
          In perpetuity.
        </CheckRow>
      </CoverRow>

      <CoverRow label="Governing Law &amp; Jurisdiction">
        <p>
          <span className="font-semibold">Governing Law:</span>{' '}
          {d.governingLaw || <em className="text-slate-400">[State]</em>}
        </p>
        <p>
          <span className="font-semibold">Jurisdiction:</span>{' '}
          {d.jurisdiction || (
            <em className="text-slate-400">[City or County and State]</em>
          )}
        </p>
      </CoverRow>

      <CoverRow label="MNDA Modifications">
        <p className="whitespace-pre-line">
          {d.modifications || <em className="text-slate-400">None.</em>}
        </p>
      </CoverRow>

      <p className="text-sm mt-6 mb-4">
        By signing this Cover Page, each party agrees to enter into this MNDA as of the
        Effective Date.
      </p>

      {/* Signature Table */}
      <table className="w-full border-collapse text-sm mb-3">
        <thead>
          <tr className="bg-slate-50">
            <th className="border border-slate-300 px-3 py-2 text-left text-xs font-semibold text-slate-600 w-[28%]"></th>
            <th className="border border-slate-300 px-3 py-2 text-center text-xs font-semibold text-slate-600">
              PARTY 1
            </th>
            <th className="border border-slate-300 px-3 py-2 text-center text-xs font-semibold text-slate-600">
              PARTY 2
            </th>
          </tr>
        </thead>
        <tbody>
          <SigRow label="Signature" p1="" p2="" isSignature />
          <SigRow label="Print Name" p1={d.party1Name} p2={d.party2Name} />
          <SigRow label="Title" p1={d.party1Title} p2={d.party2Title} />
          <SigRow label="Company" p1={d.party1Company} p2={d.party2Company} />
          <SigRow
            label="Notice Address"
            p1={d.party1Address}
            p2={d.party2Address}
            multiline
          />
          <SigRow label="Date" p1="" p2="" />
        </tbody>
      </table>

      <p className="text-[11px] text-slate-400 mb-10">
        Common Paper Mutual Non-Disclosure Agreement (Version 1.0) free to use under CC BY 4.0.
      </p>

      <hr className="border-slate-200 my-8" />

      {/* ── Standard Terms ──────────────────────────────────────── */}
      <h2 className="text-[18px] font-bold mb-6">Standard Terms</h2>

      <StandardClause n={1} title="Introduction">
        This Mutual Non-Disclosure Agreement (which incorporates these Standard Terms and the Cover
        Page (defined below)) (&ldquo;MNDA&rdquo;) allows each party (&ldquo;Disclosing Party&rdquo;) to disclose or make
        available information in connection with the Purpose which (1) the Disclosing Party
        identifies to the receiving party (&ldquo;Receiving Party&rdquo;) as &ldquo;confidential&rdquo;,
        &ldquo;proprietary&rdquo;, or the like or (2) should be reasonably understood as confidential or
        proprietary due to its nature and the circumstances of its disclosure
        (&ldquo;Confidential Information&rdquo;). Each party&rsquo;s Confidential Information also includes the
        existence and status of the parties&rsquo; discussions and information on the Cover Page.
        Confidential Information includes technical or business information, product designs or
        roadmaps, requirements, pricing, security and compliance documentation, technology,
        inventions and know-how. To use this MNDA, the parties must complete and sign a cover page
        incorporating these Standard Terms (&ldquo;Cover Page&rdquo;). Each party is identified on the Cover
        Page and capitalized terms have the meanings given herein or on the Cover Page.
      </StandardClause>

      <StandardClause n={2} title="Use and Protection of Confidential Information">
        The Receiving Party shall: (a) use Confidential Information solely for the Purpose;
        (b) not disclose Confidential Information to third parties without the Disclosing
        Party&rsquo;s prior written approval, except that the Receiving Party may disclose
        Confidential Information to its employees, agents, advisors, contractors and other
        representatives having a reasonable need to know for the Purpose, provided these
        representatives are bound by confidentiality obligations no less protective of the
        Disclosing Party than the applicable terms in this MNDA and the Receiving Party remains
        responsible for their compliance with this MNDA; and (c) protect Confidential Information
        using at least the same protections the Receiving Party uses for its own similar
        information but no less than a reasonable standard of care.
      </StandardClause>

      <StandardClause n={3} title="Exceptions">
        The Receiving Party&rsquo;s obligations in this MNDA do not apply to information that it can
        demonstrate: (a) is or becomes publicly available through no fault of the Receiving Party;
        (b) it rightfully knew or possessed prior to receipt from the Disclosing Party without
        confidentiality restrictions; (c) it rightfully obtained from a third party without
        confidentiality restrictions; or (d) it independently developed without using or
        referencing the Confidential Information.
      </StandardClause>

      <StandardClause n={4} title="Disclosures Required by Law">
        The Receiving Party may disclose Confidential Information to the extent required by law,
        regulation or regulatory authority, subpoena or court order, provided (to the extent
        legally permitted) it provides the Disclosing Party reasonable advance notice of the
        required disclosure and reasonably cooperates, at the Disclosing Party&rsquo;s expense, with
        the Disclosing Party&rsquo;s efforts to obtain confidential treatment for the Confidential
        Information.
      </StandardClause>

      <StandardClause n={5} title="Term and Termination">
        This MNDA commences on the Effective Date and expires at the end of the MNDA Term.
        Either party may terminate this MNDA for any or no reason upon written notice to the
        other party. The Receiving Party&rsquo;s obligations relating to Confidential Information will
        survive for the Term of Confidentiality, despite any expiration or termination of this
        MNDA.
      </StandardClause>

      <StandardClause n={6} title="Return or Destruction of Confidential Information">
        Upon expiration or termination of this MNDA or upon the Disclosing Party&rsquo;s earlier
        request, the Receiving Party will: (a) cease using Confidential Information; (b) promptly
        after the Disclosing Party&rsquo;s written request, destroy all Confidential Information in
        the Receiving Party&rsquo;s possession or control or return it to the Disclosing Party; and
        (c) if requested by the Disclosing Party, confirm its compliance with these obligations in
        writing. As an exception to subsection (b), the Receiving Party may retain Confidential
        Information in accordance with its standard backup or record retention policies or as
        required by law, but the terms of this MNDA will continue to apply to the retained
        Confidential Information.
      </StandardClause>

      <StandardClause n={7} title="Proprietary Rights">
        The Disclosing Party retains all of its intellectual property and other rights in its
        Confidential Information and its disclosure to the Receiving Party grants no license under
        such rights.
      </StandardClause>

      <StandardClause n={8} title="Disclaimer">
        ALL CONFIDENTIAL INFORMATION IS PROVIDED &ldquo;AS IS&rdquo;, WITH ALL FAULTS, AND WITHOUT
        WARRANTIES, INCLUDING THE IMPLIED WARRANTIES OF TITLE, MERCHANTABILITY AND FITNESS FOR A
        PARTICULAR PURPOSE.
      </StandardClause>

      <StandardClause n={9} title="Governing Law and Jurisdiction">
        This MNDA and all matters relating hereto are governed by, and construed in accordance
        with, the laws of the State of{' '}
        <strong>{d.governingLaw || '[Governing Law]'}</strong>, without regard to the conflict of
        laws provisions of such {d.governingLaw || '[Governing Law]'}. Any legal suit, action, or
        proceeding relating to this MNDA must be instituted in the federal or state courts located
        in <strong>{d.jurisdiction || '[Jurisdiction]'}</strong>. Each party irrevocably submits
        to the exclusive jurisdiction of such {d.jurisdiction || '[Jurisdiction]'} in any such
        suit, action, or proceeding.
      </StandardClause>

      <StandardClause n={10} title="Equitable Relief">
        A breach of this MNDA may cause irreparable harm for which monetary damages are an
        insufficient remedy. Upon a breach of this MNDA, the Disclosing Party is entitled to
        seek appropriate equitable relief, including an injunction, in addition to its other
        remedies.
      </StandardClause>

      <StandardClause n={11} title="General">
        Neither party has an obligation under this MNDA to disclose Confidential Information to
        the other or proceed with any proposed transaction. Neither party may assign this MNDA
        without the prior written consent of the other party, except that either party may assign
        this MNDA in connection with a merger, reorganization, acquisition or other transfer of
        all or substantially all its assets or voting securities. Any assignment in violation of
        this Section is null and void. This MNDA will bind and inure to the benefit of each
        party&rsquo;s permitted successors and assigns. Waivers must be signed by the waiving
        party&rsquo;s authorized representative and cannot be implied from conduct. If any provision
        of this MNDA is held unenforceable, it will be limited to the minimum extent necessary so
        the rest of this MNDA remains in effect. This MNDA (including the Cover Page) constitutes
        the entire agreement of the parties with respect to its subject matter, and supersedes all
        prior and contemporaneous understandings, agreements, representations, and warranties,
        whether written or oral, regarding such subject matter. This MNDA may only be amended,
        modified, waived, or supplemented by an agreement in writing signed by both parties.
        Notices, requests and approvals under this MNDA must be sent in writing to the email or
        postal addresses on the Cover Page and are deemed delivered on receipt. This MNDA may be
        executed in counterparts, including electronic copies, each of which is deemed an original
        and which together form the same agreement.
      </StandardClause>

      <p className="text-[11px] text-slate-400 mt-8">
        Common Paper Mutual Non-Disclosure Agreement{' '}
        <a href="https://commonpaper.com/standards/mutual-nda/1.0/" className="underline">
          Version 1.0
        </a>{' '}
        free to use under CC BY 4.0.
      </p>
    </div>
  )
}

function CoverRow({
  label,
  hint,
  children,
}: {
  label: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <div className="mb-5">
      <h3 className="font-bold text-[13.5px] mb-0.5">{label}</h3>
      {hint && <p className="text-[11px] text-slate-400 italic mb-1">{hint}</p>}
      <div className="text-[13px]">{children}</div>
    </div>
  )
}

function CheckRow({
  checked,
  children,
}: {
  checked: boolean
  children: React.ReactNode
}) {
  return (
    <div className={`flex items-start gap-2 ${checked ? '' : 'text-slate-400'}`}>
      <span className="mt-0.5 flex-shrink-0 text-base">{checked ? '☑' : '☐'}</span>
      <span>{children}</span>
    </div>
  )
}

function SigRow({
  label,
  p1,
  p2,
  isSignature,
  multiline,
}: {
  label: string
  p1: string
  p2: string
  isSignature?: boolean
  multiline?: boolean
}) {
  const cellH = isSignature ? 'h-10' : multiline ? 'min-h-[2.5rem]' : 'h-8'
  return (
    <tr>
      <td className="border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-600 align-top">
        {label}
      </td>
      <td className={`border border-slate-300 px-3 py-1.5 text-xs align-top ${cellH} whitespace-pre-line`}>
        {p1}
      </td>
      <td className={`border border-slate-300 px-3 py-1.5 text-xs align-top ${cellH} whitespace-pre-line`}>
        {p2}
      </td>
    </tr>
  )
}

function StandardClause({
  n,
  title,
  children,
}: {
  n: number
  title: string
  children: React.ReactNode
}) {
  return (
    <p className="mb-4 text-[13px] leading-[1.75]">
      <strong>
        {n}. {title}.
      </strong>{' '}
      {children}
    </p>
  )
}

export default function NdaCreator() {
  const [d, setD] = useState<FormData>(defaults)

  function set<K extends keyof FormData>(key: K, value: FormData[K]) {
    setD((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="flex flex-col h-full" style={{ fontFamily: 'var(--font-geist), system-ui, sans-serif' }}>

      {/* ── Header ────────────────────────────────────────────── */}
      <header className="no-print flex items-center justify-between px-6 py-3 bg-white border-b border-slate-200 shadow-sm flex-shrink-0 z-10">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600 text-white text-sm font-bold">N</div>
          <div>
            <h1 className="text-sm font-bold text-slate-800 leading-none">Mutual NDA Creator</h1>
            <p className="text-[11px] text-slate-400 mt-0.5">Powered by Common Paper Standard Terms v1.0</p>
          </div>
        </div>
        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 active:bg-indigo-800 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
            <path fillRule="evenodd" d="M10 3a.75.75 0 01.75.75v7.44l2.47-2.47a.75.75 0 111.06 1.06l-3.75 3.75a.75.75 0 01-1.06 0L5.72 9.78a.75.75 0 111.06-1.06l2.47 2.47V3.75A.75.75 0 0110 3zM3.75 15a.75.75 0 000 1.5h12.5a.75.75 0 000-1.5H3.75z" clipRule="evenodd" />
          </svg>
          Download PDF
        </button>
      </header>

      {/* ── Two-panel layout ──────────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden">

        {/* Left: Form */}
        <aside className="no-print w-[400px] flex-shrink-0 flex flex-col overflow-y-auto bg-slate-50 border-r border-slate-200 p-5 gap-5">

          <Section title="Agreement Details">
            <Field label="Purpose" hint="How Confidential Information may be used">
              <textarea
                className={textareaCls}
                rows={3}
                value={d.purpose}
                onChange={(e) => set('purpose', e.target.value)}
              />
            </Field>
            <Field label="Effective Date">
              <input
                type="date"
                className={inputCls}
                value={d.effectiveDate}
                onChange={(e) => set('effectiveDate', e.target.value)}
              />
            </Field>
            <Field label="MNDA Term" hint="How long this agreement lasts">
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="radio"
                    name="mndaTerm"
                    checked={d.mndaTermType === 'expires'}
                    onChange={() => set('mndaTermType', 'expires')}
                    className="accent-indigo-600"
                  />
                  Expires after
                  <input
                    type="number"
                    min={1}
                    className={`${inputCls} w-16 py-1`}
                    value={d.mndaTermYears}
                    disabled={d.mndaTermType !== 'expires'}
                    onChange={(e) => set('mndaTermYears', e.target.value)}
                  />
                  year(s)
                </label>
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="radio"
                    name="mndaTerm"
                    checked={d.mndaTermType === 'until_terminated'}
                    onChange={() => set('mndaTermType', 'until_terminated')}
                    className="accent-indigo-600"
                  />
                  Until terminated
                </label>
              </div>
            </Field>
            <Field label="Term of Confidentiality" hint="How long Confidential Information is protected">
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="radio"
                    name="confTerm"
                    checked={d.confidentialityType === 'years'}
                    onChange={() => set('confidentialityType', 'years')}
                    className="accent-indigo-600"
                  />
                  <input
                    type="number"
                    min={1}
                    className={`${inputCls} w-16 py-1`}
                    value={d.confidentialityYears}
                    disabled={d.confidentialityType !== 'years'}
                    onChange={(e) => set('confidentialityYears', e.target.value)}
                  />
                  year(s) from Effective Date
                </label>
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="radio"
                    name="confTerm"
                    checked={d.confidentialityType === 'perpetuity'}
                    onChange={() => set('confidentialityType', 'perpetuity')}
                    className="accent-indigo-600"
                  />
                  In perpetuity
                </label>
              </div>
            </Field>
            <Field label="Governing Law" hint="State whose laws govern this agreement">
              <input
                type="text"
                className={inputCls}
                placeholder="e.g. Delaware"
                value={d.governingLaw}
                onChange={(e) => set('governingLaw', e.target.value)}
              />
            </Field>
            <Field label="Jurisdiction" hint="Courts with exclusive jurisdiction">
              <input
                type="text"
                className={inputCls}
                placeholder="e.g. New Castle County, DE"
                value={d.jurisdiction}
                onChange={(e) => set('jurisdiction', e.target.value)}
              />
            </Field>
            <Field label="MNDA Modifications" hint="Optional — list any changes to the Standard Terms">
              <textarea
                className={textareaCls}
                rows={3}
                placeholder="None"
                value={d.modifications}
                onChange={(e) => set('modifications', e.target.value)}
              />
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
