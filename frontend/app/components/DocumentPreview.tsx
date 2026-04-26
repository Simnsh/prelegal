import { NDAFormData } from './NdaCreator'

function formatDate(iso: string) {
  if (!iso) return '[Effective Date]'
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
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

function CheckRow({ checked, children }: { checked: boolean; children: React.ReactNode }) {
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

function StandardClause({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <p className="mb-4 text-[13px] leading-[1.75]">
      <strong>{n}. {title}.</strong> {children}
    </p>
  )
}

export default function DocumentPreview({ d }: { d: NDAFormData }) {
  return (
    <div className="print-document bg-white rounded-xl shadow-lg p-10 min-h-full font-serif text-[13.5px] leading-[1.75] text-slate-900">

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
          {d.jurisdiction || <em className="text-slate-400">[City or County and State]</em>}
        </p>
      </CoverRow>

      <CoverRow label="MNDA Modifications">
        <p className="whitespace-pre-line">
          {d.modifications || <em className="text-slate-400">None.</em>}
        </p>
      </CoverRow>

      <p className="text-sm mt-6 mb-4">
        By signing this Cover Page, each party agrees to enter into this MNDA as of the Effective Date.
      </p>

      <table className="w-full border-collapse text-sm mb-3">
        <thead>
          <tr className="bg-slate-50">
            <th className="border border-slate-300 px-3 py-2 text-left text-xs font-semibold text-slate-600 w-[28%]"></th>
            <th className="border border-slate-300 px-3 py-2 text-center text-xs font-semibold text-slate-600">PARTY 1</th>
            <th className="border border-slate-300 px-3 py-2 text-center text-xs font-semibold text-slate-600">PARTY 2</th>
          </tr>
        </thead>
        <tbody>
          <SigRow label="Signature" p1="" p2="" isSignature />
          <SigRow label="Print Name" p1={d.party1Name} p2={d.party2Name} />
          <SigRow label="Title" p1={d.party1Title} p2={d.party2Title} />
          <SigRow label="Company" p1={d.party1Company} p2={d.party2Company} />
          <SigRow label="Notice Address" p1={d.party1Address} p2={d.party2Address} multiline />
          <SigRow label="Date" p1="" p2="" />
        </tbody>
      </table>

      <p className="text-[11px] text-slate-400 mb-10">
        Common Paper Mutual Non-Disclosure Agreement (Version 1.0) free to use under CC BY 4.0.
      </p>

      <hr className="border-slate-200 my-8" />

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
