import React, { useState } from 'react';

export const FEATURED_CASE_IDS = [
  'ai-vast',
  'ai-image-localization',
  'ai-openscied',
] as const;

export const isFeaturedCaseId = (id: string): boolean =>
  (FEATURED_CASE_IDS as readonly string[]).includes(id);

const SurfaceCard: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => (
  <div
    className={`bg-white/55 backdrop-blur-md border border-[#D9D9D9] shadow-[inset_0_0_24px_rgba(255,255,255,0.25)] rounded-sm ${className}`}
  >
    {children}
  </div>
);

const ModuleHeader: React.FC<{
  index: string;
  kicker: string;
  title: string;
  accentBg: string;
  accentText?: string;
  kickerColor: string;
}> = ({ index, kicker, title, accentBg, accentText = 'text-white', kickerColor }) => (
  <div className="flex items-center gap-3.5">
    <span
      className={`w-9 h-9 rounded-sm font-mono text-[19px] font-bold leading-none flex items-center justify-center shrink-0 ${accentBg} ${accentText}`}
    >
      {index}
    </span>
    <div>
      <div className={`text-[10px] font-mono font-normal tracking-[0.18em] uppercase ${kickerColor}`}>
        {kicker}
      </div>
      <h2 className="text-base md:text-[17px] font-medium text-[#1D3557] leading-[1.4]">
        {title}
      </h2>
    </div>
  </div>
);

/* ================================================================
 * 01. VAST — ASSET SOURCING & REVIEW
 * ================================================================ */
const VastCaseStudy: React.FC = () => {
  const [selected, setSelected] = useState<'A' | 'B'>('A');
  const isA = selected === 'A';

  return (
    <div className="space-y-14">
      {/* Module 01: Challenge & ownership */}
      <section className="border-l-[3px] border-[#EB431D] pl-4 md:pl-7">
        <div className="mb-6">
          <ModuleHeader
            index="01"
            kicker="Case Study"
            title="Challenge & ownership"
            accentBg="bg-[#EB431D]"
            kickerColor="text-[#EB431D]"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
          <SurfaceCard className="md:col-span-3 p-6">
            <div className="text-[10px] font-mono font-normal text-stone-500 uppercase tracking-[0.16em] mb-2">
              The Context Gap
            </div>
            <p className="text-[15px] font-normal text-stone-700 leading-[1.8]">
              An image brief can contain style requirements, required objects, and usage constraints, while search results rarely carry all of that context. The gap was between finding something plausible and handing off something a designer had actually chosen.
            </p>
          </SurfaceCard>
          <div className="md:col-span-2 bg-[#F5F5F0]/90 border border-[#D9D9D9] border-t-2 border-t-[#EB431D] rounded-sm p-6">
            <div className="text-[10px] font-mono font-normal text-[#EB431D] uppercase tracking-[0.16em] mb-2">
              My Role
            </div>
            <p className="text-sm font-normal text-stone-700 leading-relaxed">
              I designed the product logic and interface for asset discovery, comparison, and selection. Engineering collaborators supported backend integration and deployment.
            </p>
          </div>
        </div>
      </section>

      {/* Module 02: Workflow & Decision Boundary */}
      <section className="border-l-[3px] border-[#1156D0] pl-4 md:pl-7">
        <div className="mb-6">
          <ModuleHeader
            index="02"
            kicker="Workflow"
            title="How the system works"
            accentBg="bg-[#1156D0]"
            kickerColor="text-[#1156D0]"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
          {[
            ['01 · BRIEF', 'Read the brief', 'Turn the document and visual references into explicit image needs.'],
            ['02 · RETRIEVE', 'Find candidates', 'Search available sources and use visual matching to narrow the shortlist.'],
            ['03 · DECIDE', 'Review & select', 'A designer checks fit, context and the brief before selecting.'],
            ['04 · HANDOFF', 'Prepare handoff', 'Carry the selected asset and relevant metadata into asset intake.'],
          ].map(([kicker, heading, desc]) => (
            <SurfaceCard key={kicker} className="p-5">
              <div className="font-mono text-[10px] font-normal text-[#1156D0] tracking-[0.16em] mb-2">{kicker}</div>
              <h3 className="text-[15px] font-semibold text-[#1D3557] mb-1.5">{heading}</h3>
              <p className="text-sm font-normal text-stone-600 leading-relaxed">{desc}</p>
            </SurfaceCard>
          ))}
        </div>

        <div className="bg-[#F5F5F0]/90 border border-[#D9D9D9] rounded-sm p-5">
          <div className="text-[10px] font-mono font-normal text-[#1156D0] uppercase tracking-[0.16em] mb-3">
            Decision Boundary — Who Decides What
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="bg-white/85 border border-[#D9D9D9] rounded-sm p-3.5">
              <span className="inline-block font-mono text-[10px] font-normal text-stone-500 tracking-[0.14em] uppercase mb-1">
                Repeatable Rules
              </span>
              <p className="text-stone-700 font-normal leading-relaxed">
                Structured fields, metadata packaging, and consistent formatting.
              </p>
            </div>
            <div className="bg-[#1156D0]/[0.06] border border-[#1156D0]/25 rounded-sm p-3.5">
              <span className="inline-block font-mono text-[10px] font-normal text-[#1156D0] tracking-[0.14em] uppercase mb-1">
                AI Suggestion
              </span>
              <p className="text-stone-700 font-normal leading-relaxed">
                Suggest and prioritize candidate assets against the brief.
              </p>
            </div>
            <div className="bg-[#EB431D]/[0.06] border border-[#EB431D]/25 rounded-sm p-3.5">
              <span className="inline-block font-mono text-[10px] font-normal text-[#EB431D] tracking-[0.14em] uppercase mb-1">
                Human Selection
              </span>
              <p className="text-stone-700 font-normal leading-relaxed">
                Visual selection and separate licensing decisions stay with people.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Module 03: Interactive Review Example */}
      <section className="border-l-[3px] border-[#F3B013] pl-4 md:pl-7">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <ModuleHeader
            index="03"
            kicker="Review Example"
            title="The designer has the final say"
            accentBg="bg-[#F3B013]"
            accentText="text-[#1D3557]"
            kickerColor="text-[#775508]"
          />
          <span className="text-[11px] font-mono font-normal text-stone-500 bg-white/75 border border-[#D9D9D9] px-2.5 py-1 rounded-sm">
            Click Candidate A or B to compare
          </span>
        </div>

        <p className="text-sm font-normal text-stone-700 mb-5 leading-relaxed">
          The shortlist keeps the original brief in view. Choosing an image is separate from clearing its usage rights.
        </p>

        <figure>
          <SurfaceCard className="p-5 md:p-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Col 1: Brief */}
              <div className="lg:col-span-4 bg-white border border-[#D9D9D9] border-t-2 border-t-[#1D3557] rounded-sm p-4 flex flex-col justify-between">
                <div>
                  <div className="font-mono text-[10px] font-normal text-stone-500 tracking-[0.14em] uppercase mb-1">
                    01 / Brief
                  </div>
                  <div className="text-sm font-medium text-[#1D3557] mb-3">What the image must do</div>
                  <p className="text-sm font-normal text-stone-700 leading-relaxed bg-[#F5F5F0] p-3 rounded-sm border border-[#E5E5E5] mb-4">
                    “River valley at dawn. Wide composition, visible river bend, no buildings.”
                  </p>
                  <div className="text-[10px] font-mono font-normal text-stone-400 uppercase tracking-[0.14em] mb-2">
                    Brief Criteria
                  </div>
                  <ul className="space-y-1.5 text-xs font-mono font-normal">
                    <li className="flex items-center justify-between text-[#1A824E]">
                      <span>Wide dawn valley</span>
                      <span>PASS</span>
                    </li>
                    <li className={`flex items-center justify-between ${isA ? 'text-[#1A824E]' : 'text-[#EB431D]'}`}>
                      <span>Visible river bend</span>
                      <span>{isA ? 'PASS' : 'MISSING'}</span>
                    </li>
                    <li className={`flex items-center justify-between ${isA ? 'text-[#1A824E]' : 'text-[#EB431D]'}`}>
                      <span>No buildings</span>
                      <span>{isA ? 'PASS' : 'VIOLATED'}</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-4 pt-3 border-t border-[#E5E5E5] text-xs font-normal text-stone-500 leading-relaxed">
                  Keep the brief visible so the reviewer can assess more than visual similarity.
                </div>
              </div>

              {/* Col 2: Candidates A & B */}
              <div className="lg:col-span-4 flex flex-col gap-3">
                <div className="font-mono text-[10px] font-normal text-stone-500 tracking-[0.14em] uppercase">
                  02 / Review — Compare candidates
                </div>

                <button
                  type="button"
                  onClick={() => setSelected('A')}
                  className={`text-left rounded-sm p-3 transition-all cursor-pointer ${
                    isA
                      ? 'border-2 border-[#1156D0] bg-[#1156D0]/[0.06]'
                      : 'border border-[#D1CBC1] bg-[#F5F5F0] hover:border-stone-400'
                  }`}
                >
                  <svg viewBox="0 0 248 102" className="w-full h-auto rounded-sm mb-2.5 block" aria-label="Abstract river valley with a visible river bend">
                    <rect width="248" height="102" fill="#E5DED0" />
                    <circle cx="196" cy="27" r="14" fill="#EB431D" />
                    <path d="M 0 68 Q 55 36 120 56 T 248 48 L 248 102 L 0 102 Z" fill="#8095B4" />
                    <path d="M 0 76 Q 68 50 144 70 T 248 62 L 248 102 L 0 102 Z" fill="#1D3557" />
                    <path d="M 0 84 Q 82 68 158 84 T 248 76 L 248 102 L 0 102 Z" fill="#365675" />
                    <path d="M 118 68 C 142 75 94 84 134 94 C 154 98 168 100 176 102" fill="none" stroke="#90B7ED" strokeWidth="8" strokeLinecap="round" />
                  </svg>
                  <div className="flex items-center justify-between font-mono text-[11px] font-normal">
                    <span className="text-[#1156D0]">A · DESIGNER SELECTED</span>
                    <span className={`px-1.5 py-0.5 rounded-sm text-[10px] ${isA ? 'bg-[#1156D0] text-white' : 'bg-stone-200 text-stone-600'}`}>
                      {isA ? 'ACTIVE' : 'INSPECT'}
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setSelected('B')}
                  className={`text-left rounded-sm p-3 transition-all cursor-pointer ${
                    !isA
                      ? 'border-2 border-[#EB431D] bg-[#EB431D]/[0.06]'
                      : 'border border-[#D1CBC1] bg-[#F5F5F0] hover:border-stone-400'
                  }`}
                >
                  <svg viewBox="0 0 248 102" className="w-full h-auto rounded-sm mb-2.5 block" aria-label="Abstract valley with a building in view">
                    <rect width="248" height="102" fill="#E5DED0" />
                    <circle cx="58" cy="28" r="14" fill="#EB431D" />
                    <path d="M 0 66 Q 62 38 134 56 T 248 50 L 248 102 L 0 102 Z" fill="#8095B4" />
                    <path d="M 0 76 Q 74 52 152 70 T 248 64 L 248 102 L 0 102 Z" fill="#1D3557" />
                    <path d="M 0 85 Q 84 70 162 84 T 248 78 L 248 102 L 0 102 Z" fill="#365675" />
                    <g transform="translate(160, 62)">
                      <rect x="0" y="8" width="24" height="16" fill="#F5F5F0" stroke="#1D3557" strokeWidth="1.2" />
                      <polygon points="-3,9 12,-3 27,9" fill="#EB431D" />
                      <rect x="9" y="14" width="6" height="10" fill="#1D3557" />
                    </g>
                  </svg>
                  <div className="flex items-center justify-between font-mono text-[11px] font-normal">
                    <span className="text-stone-600">B · BUILDING IN VIEW</span>
                    <span className={`px-1.5 py-0.5 rounded-sm text-[10px] ${!isA ? 'bg-[#EB431D] text-white' : 'bg-stone-200 text-stone-600'}`}>
                      {!isA ? 'FLAGGED' : 'INSPECT'}
                    </span>
                  </div>
                </button>
              </div>

              {/* Col 3: Traceable Handoff */}
              <div className="lg:col-span-4 bg-white border border-[#D9D9D9] border-t-2 border-t-[#F3B013] rounded-sm p-4 flex flex-col justify-between">
                <div>
                  <div className="font-mono text-[10px] font-normal text-[#775508] tracking-[0.14em] uppercase mb-1">
                    03 / Handoff
                  </div>
                  <div className="text-sm font-medium text-[#1D3557] mb-3">Keep the decision traceable</div>

                  <div className="space-y-2.5 text-xs bg-[#F5F5F0] p-3.5 rounded-sm border border-[#E5E5E5] mb-4">
                    <div className="flex items-center justify-between border-b border-stone-200 pb-2">
                      <span className="font-mono font-normal text-stone-500">ASSET</span>
                      <span className="font-medium text-[#1D3557]">{isA ? 'Candidate A' : 'Candidate B'}</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-stone-200 pb-2">
                      <span className="font-mono font-normal text-stone-500">SELECTION</span>
                      <span className={`font-mono font-normal ${isA ? 'text-[#1A824E]' : 'text-[#EB431D]'}`}>
                        {isA ? 'Design reviewed' : 'Held · Brief mismatch'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-normal text-stone-500">SOURCE &amp; CREDIT</span>
                      <span className="font-mono font-normal text-stone-700">
                        {isA ? 'Carried forward' : 'Blocked from intake'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#EB431D]/[0.07] border border-[#EB431D]/30 rounded-sm p-3.5">
                  <div className="font-mono text-[10px] font-normal text-[#EB431D] tracking-[0.14em] uppercase mb-1">
                    RIGHTS · NOT CLEARED
                  </div>
                  <p className="text-xs font-normal text-stone-700 leading-relaxed">
                    Usage terms still need separate review.
                  </p>
                </div>
              </div>
            </div>

            <figcaption className="mt-4 pt-3 border-t border-[#D9D9D9] text-[10px] font-mono font-normal tracking-[0.08em] text-stone-500 leading-relaxed">
              Concept interface using independently drawn assets and sample data. Not a product screenshot or a statement that licensing is automated.
            </figcaption>
          </SurfaceCard>
        </figure>
      </section>

      {/* Module 04: Outcome & limits */}
      <section className="border-l-[3px] border-[#1A824E] pl-4 md:pl-7">
        <div className="mb-5">
          <ModuleHeader
            index="04"
            kicker="Case Study"
            title="Outcome & limits"
            accentBg="bg-[#1A824E]"
            kickerColor="text-[#17633D]"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SurfaceCard className="p-5">
            <div className="font-mono text-[10px] font-normal text-[#17633D] uppercase tracking-[0.16em] mb-2">
              Contribution
            </div>
            <p className="text-sm font-normal text-stone-700 leading-relaxed">
              The workflow was used internally and iterated. Its contribution was making candidate review and the next handoff explicit.
            </p>
          </SurfaceCard>
          <div className="bg-[#F5F5F0]/90 border border-[#D9D9D9] rounded-sm p-5">
            <div className="font-mono text-[10px] font-normal text-stone-500 uppercase tracking-[0.16em] mb-2">
              Explicit Limits
            </div>
            <p className="text-sm font-normal text-stone-600 leading-relaxed">
              This case does not claim measured time savings, independent ownership of deployment, or end-to-end automation of licensing and purchasing.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ================================================================
 * 02. IMAGE LOCALIZATION — HUMAN-IN-THE-LOOP PRODUCTION
 * ================================================================ */
const LocalizationCaseStudy: React.FC = () => {
  const [stage, setStage] = useState<'source' | 'candidate' | 'approved'>('candidate');
  const [viewMode, setViewMode] = useState<'inspector' | 'grid'>('inspector');

  const lbl1 = stage === 'source' ? 'Evaporation' : 'Evaporación';
  const lbl2 = stage === 'approved' ? 'Escorrentía' : 'Runoff';
  const lbl1Stroke = stage === 'approved' ? '#1A824E' : '#1D3557';
  const lbl2Stroke = stage === 'candidate' ? '#EB431D' : stage === 'approved' ? '#1A824E' : '#1D3557';
  const lbl2TextFill = stage === 'candidate' ? '#EB431D' : '#1D3557';

  return (
    <div className="space-y-14">
      {/* Module 01: Challenge & ownership */}
      <section className="border-l-[3px] border-[#EB431D] pl-4 md:pl-7">
        <div className="mb-6">
          <ModuleHeader
            index="01"
            kicker="Case Study"
            title="Challenge & ownership"
            accentBg="bg-[#EB431D]"
            kickerColor="text-[#EB431D]"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
          <SurfaceCard className="md:col-span-3 p-6">
            <div className="text-[10px] font-mono font-normal text-stone-500 uppercase tracking-[0.16em] mb-2">
              Hidden Failure Modes
            </div>
            <p className="text-[15px] font-normal text-stone-700 leading-[1.8] mb-4">
              An illustration can look finished while still containing an English label, a clipped translation, or a changed visual detail. The process had to keep unreviewed edits separate from assets ready for delivery.
            </p>
            <div className="flex flex-wrap gap-2 text-[11px] font-mono font-normal">
              <span className="px-2 py-1 rounded-sm bg-[#EB431D]/10 text-[#EB431D]">Missed English label</span>
              <span className="px-2 py-1 rounded-sm bg-[#EB431D]/10 text-[#EB431D]">Clipped translation</span>
              <span className="px-2 py-1 rounded-sm bg-[#EB431D]/10 text-[#EB431D]">Visual drift</span>
            </div>
          </SurfaceCard>
          <div className="md:col-span-2 bg-[#F5F5F0]/90 border border-[#D9D9D9] border-t-2 border-t-[#EB431D] rounded-sm p-6">
            <div className="text-[10px] font-mono font-normal text-[#EB431D] uppercase tracking-[0.16em] mb-2">
              My Role
            </div>
            <p className="text-sm font-normal text-stone-700 leading-relaxed">
              I worked on the batch workflow and reviewer handoff, including packaging images with translation data and identifying edits that needed human attention.
            </p>
          </div>
        </div>
      </section>

      {/* Module 02: Workflow */}
      <section className="border-l-[3px] border-[#1156D0] pl-4 md:pl-7">
        <div className="mb-6">
          <ModuleHeader
            index="02"
            kicker="Workflow"
            title="How the system works"
            accentBg="bg-[#1156D0]"
            kickerColor="text-[#1156D0]"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
          {[
            ['01 · PACKAGE', 'Package inputs', 'Pair source images with a translation table for batch intake.', 'text-[#1156D0]', ''],
            ['02 · GENERATE', 'Create candidate edits', 'Apply translated text to the relevant parts of the image.', 'text-[#1156D0]', ''],
            ['03 · REVIEW', 'Review exceptions', 'Check for missing labels, meaning changes, clipping and visual drift.', 'text-[#EB431D]', 'border-t-2 border-t-[#EB431D]'],
            ['04 · DELIVER', 'Deliver approved assets', 'Keep the original and review notes available until the edit is approved.', 'text-[#1A824E]', ''],
          ].map(([kicker, heading, desc, color, extra]) => (
            <SurfaceCard key={kicker} className={`p-5 ${extra}`}>
              <div className={`font-mono text-[10px] font-normal tracking-[0.16em] mb-2 ${color}`}>{kicker}</div>
              <h3 className="text-[15px] font-semibold text-[#1D3557] mb-1.5">{heading}</h3>
              <p className="text-sm font-normal text-stone-600 leading-relaxed">{desc}</p>
            </SurfaceCard>
          ))}
        </div>

        <div className="bg-[#1156D0]/[0.06] border border-[#1156D0]/25 rounded-sm p-4 text-xs md:text-sm font-normal text-stone-800 flex items-start gap-3">
          <span className="font-mono font-normal text-[#1156D0] uppercase shrink-0 tracking-[0.08em]">Quality Gate:</span>
          <span>A generated edit is a candidate. It only moves downstream after the checks that apply to it.</span>
        </div>
      </section>

      {/* Module 03: Interactive QA Gate */}
      <section className="border-l-[3px] border-[#EB431D] pl-4 md:pl-7">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <ModuleHeader
            index="03"
            kicker="Review Example"
            title="Same diagram. One missed label."
            accentBg="bg-[#EB431D]"
            kickerColor="text-[#EB431D]"
          />
          <div className="flex items-center gap-1 bg-white/80 border border-[#D9D9D9] rounded-sm p-1 font-mono text-[11px] font-normal">
            <button
              type="button"
              onClick={() => setViewMode('inspector')}
              className={`px-2.5 py-1 rounded-sm cursor-pointer transition-colors ${
                viewMode === 'inspector' ? 'bg-[#1D3557] text-white' : 'text-stone-600 hover:text-[#1D3557]'
              }`}
            >
              QA Inspector
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`px-2.5 py-1 rounded-sm cursor-pointer transition-colors ${
                viewMode === 'grid' ? 'bg-[#1D3557] text-white' : 'text-stone-600 hover:text-[#1D3557]'
              }`}
            >
              All 3 Stages
            </button>
          </div>
        </div>

        <p className="text-sm font-normal text-stone-700 mb-5 leading-relaxed">
          Keep the illustration and arrows fixed. Compare only what changed, so the reviewer can spot the missed translation immediately.
        </p>

        <figure>
          <SurfaceCard className="p-5 md:p-6">
            {viewMode === 'inspector' ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7">
                  <div className="grid grid-cols-3 gap-2 mb-4 font-mono text-[11px] font-normal">
                    <button
                      type="button"
                      onClick={() => setStage('source')}
                      className={`py-2 px-2.5 rounded-sm text-left cursor-pointer transition-all ${
                        stage === 'source'
                          ? 'border-2 border-[#1D3557] bg-[#1D3557]/[0.06] text-[#1D3557]'
                          : 'border border-[#D9D9D9] bg-white text-stone-600'
                      }`}
                    >
                      <div className="text-[10px] opacity-70">01 / SOURCE</div>
                      <div className="font-sans text-xs font-medium mt-0.5">English</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setStage('candidate')}
                      className={`py-2 px-2.5 rounded-sm text-left cursor-pointer transition-all ${
                        stage === 'candidate'
                          ? 'border-2 border-[#EB431D] bg-[#EB431D]/[0.07] text-[#EB431D]'
                          : 'border border-[#D9D9D9] bg-white text-stone-600'
                      }`}
                    >
                      <div className="text-[10px]">02 / CANDIDATE</div>
                      <div className="font-sans text-xs font-medium mt-0.5">1 Exception</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setStage('approved')}
                      className={`py-2 px-2.5 rounded-sm text-left cursor-pointer transition-all ${
                        stage === 'approved'
                          ? 'border-2 border-[#1A824E] bg-[#1A824E]/[0.07] text-[#1A824E]'
                          : 'border border-[#D9D9D9] bg-white text-stone-600'
                      }`}
                    >
                      <div className="text-[10px] opacity-70">03 / AFTER REVIEW</div>
                      <div className="font-sans text-xs font-medium mt-0.5">Spanish</div>
                    </button>
                  </div>

                  <div className="bg-white border border-[#D9D9D9] rounded-sm p-4">
                    <svg viewBox="0 0 320 185" className="w-full h-auto rounded-sm block" aria-label="Water cycle localization review diagram">
                      <rect width="320" height="185" fill="#E1E9F4" rx="2" />
                      <path d="M 0 112 Q 70 68 155 104 T 320 96 L 320 185 L 0 185 Z" fill="#A1B2B1" />
                      <path d="M 0 132 Q 95 92 185 130 L 320 122 L 320 185 L 0 185 Z" fill="#718BA6" />
                      <path d="M 0 144 Q 65 134 148 152 T 230 185 L 0 185 Z" fill="#1156D0" />
                      <path d="M 76 134 C 66 105 74 78 96 58" fill="none" stroke="#1D3557" strokeWidth="2.4" strokeDasharray="4 3" />
                      <polygon points="99,55 90,57 96,64" fill="#1D3557" />
                      <path d="M 244 98 C 218 112 192 128 164 144" fill="none" stroke="#1D3557" strokeWidth="2.4" />
                      <polygon points="159,147 169,146 164,139" fill="#1D3557" />
                      <g transform="translate(24, 24)">
                        <rect x="0" y="0" width="112" height="28" rx="3" fill="#FFFFFF" stroke={lbl1Stroke} strokeWidth="1.2" />
                        <text x="56" y="18" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1D3557">
                          {lbl1}
                        </text>
                      </g>
                      <g transform="translate(192, 134)">
                        <rect
                          x="0"
                          y="0"
                          width="106"
                          height="28"
                          rx="3"
                          fill="#FFFFFF"
                          stroke={lbl2Stroke}
                          strokeWidth={stage === 'candidate' ? '2.8' : '1.4'}
                        />
                        <text x="53" y="18" textAnchor="middle" fontSize="12" fontWeight="600" fill={lbl2TextFill}>
                          {lbl2}
                        </text>
                      </g>
                    </svg>
                    <div
                      className={`mt-3 text-xs font-mono font-normal ${
                        stage === 'candidate' ? 'text-[#EB431D]' : stage === 'approved' ? 'text-[#1A824E]' : 'text-stone-600'
                      }`}
                    >
                      {stage === 'source'
                        ? 'Source image and original labels.'
                        : stage === 'candidate'
                        ? 'Runoff is still in English. Hold for review.'
                        : 'Both labels are translated; the illustration is unchanged.'}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white border border-[#D9D9D9] rounded-sm p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-[10px] font-normal text-stone-500 uppercase tracking-[0.14em]">
                        QA Verification Log
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-sm text-white font-mono text-[10px] font-normal ${
                          stage === 'candidate' ? 'bg-[#EB431D]' : stage === 'approved' ? 'bg-[#1A824E]' : 'bg-[#1D3557]'
                        }`}
                      >
                        {stage === 'source' ? 'SOURCE · EN' : stage === 'candidate' ? 'HOLD · REVIEW' : 'APPROVED · ES'}
                      </span>
                    </div>

                    <div className="space-y-2.5 text-xs mb-5 font-mono font-normal">
                      <div className="flex items-center justify-between p-2.5 rounded-sm bg-[#F5F5F0]">
                        <span className="text-stone-600">Illustration geometry</span>
                        <span className="text-[#1A824E]">LOCKED</span>
                      </div>
                      <div className="flex items-center justify-between p-2.5 rounded-sm bg-[#F5F5F0]">
                        <span className="text-stone-600">Flow arrows &amp; layout</span>
                        <span className="text-[#1A824E]">LOCKED</span>
                      </div>
                      <div
                        className={`flex items-center justify-between p-2.5 rounded-sm ${
                          stage === 'source'
                            ? 'bg-[#F5F5F0]'
                            : 'bg-[#1A824E]/[0.07] border border-[#1A824E]/20'
                        }`}
                      >
                        <span className="text-stone-700">
                          {stage === 'source' ? 'Label 01: Evaporation' : 'Evaporation → Evaporación'}
                        </span>
                        <span className={stage === 'source' ? 'text-stone-500' : 'text-[#1A824E]'}>
                          {stage === 'source' ? 'EN' : 'OK'}
                        </span>
                      </div>
                      <div
                        className={`flex items-center justify-between p-2.5 rounded-sm ${
                          stage === 'candidate'
                            ? 'bg-[#EB431D]/[0.08] border border-[#EB431D]/35'
                            : stage === 'approved'
                            ? 'bg-[#1A824E]/[0.07] border border-[#1A824E]/25'
                            : 'bg-[#F5F5F0]'
                        }`}
                      >
                        <span
                          className={
                            stage === 'candidate'
                              ? 'text-[#EB431D]'
                              : stage === 'approved'
                              ? 'text-stone-700'
                              : 'text-stone-600'
                          }
                        >
                          {stage === 'source'
                            ? 'Label 02: Runoff'
                            : stage === 'candidate'
                            ? 'Runoff → [Untranslated]'
                            : 'Runoff → Escorrentía'}
                        </span>
                        <span
                          className={
                            stage === 'candidate' ? 'text-[#EB431D]' : stage === 'approved' ? 'text-[#1A824E]' : 'text-stone-500'
                          }
                        >
                          {stage === 'source' ? 'EN' : stage === 'candidate' ? 'MISSED' : 'FIXED'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setStage(stage === 'source' ? 'candidate' : stage === 'candidate' ? 'approved' : 'candidate')
                    }
                    className="w-full py-2.5 px-4 rounded-sm bg-[#1D3557] hover:bg-[#EB431D] text-white font-mono text-xs font-normal tracking-wider uppercase transition-colors cursor-pointer"
                  >
                    {stage === 'source'
                      ? 'Inspect Batch Candidate →'
                      : stage === 'candidate'
                      ? 'Apply Human Fix → Escorrentía'
                      : 'Reset to Candidate Exception'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    key: 'source',
                    title: '01 / SOURCE · English',
                    border: 'border-t-[#1D3557]',
                    titleColor: 'text-stone-500',
                    l1: 'Evaporation',
                    l2: 'Runoff',
                    s1: '#1D3557',
                    s2: '#1D3557',
                    sw2: '1',
                    c2: '#1D3557',
                    cap: 'Source image and original labels.',
                    capColor: 'text-stone-600',
                  },
                  {
                    key: 'candidate',
                    title: '02 / CANDIDATE · Hold',
                    border: 'border-t-[#EB431D]',
                    titleColor: 'text-[#EB431D]',
                    l1: 'Evaporación',
                    l2: 'Runoff',
                    s1: '#1D3557',
                    s2: '#EB431D',
                    sw2: '2.5',
                    c2: '#EB431D',
                    cap: 'Runoff is still in English. Hold for review.',
                    capColor: 'text-[#EB431D]',
                  },
                  {
                    key: 'approved',
                    title: '03 / AFTER REVIEW · Spanish',
                    border: 'border-t-[#1A824E]',
                    titleColor: 'text-[#1A824E]',
                    l1: 'Evaporación',
                    l2: 'Escorrentía',
                    s1: '#1A824E',
                    s2: '#1A824E',
                    sw2: '1.2',
                    c2: '#1D3557',
                    cap: 'Both labels are translated; the illustration is unchanged.',
                    capColor: 'text-stone-600',
                  },
                ].map((card) => (
                  <div key={card.key} className={`bg-white border border-[#D9D9D9] border-t-2 ${card.border} rounded-sm p-3.5`}>
                    <div className={`font-mono text-[10px] font-normal tracking-[0.1em] mb-2 ${card.titleColor}`}>{card.title}</div>
                    <svg viewBox="0 0 250 145" className="w-full h-auto rounded-sm mb-2">
                      <rect width="250" height="145" fill="#E1E9F4" />
                      <path d="M 0 88 Q 55 54 125 82 T 250 76 L 250 145 L 0 145 Z" fill="#A1B2B1" />
                      <path d="M 0 104 Q 76 74 148 102 L 250 96 L 250 145 L 0 145 Z" fill="#718BA6" />
                      <path d="M 0 112 Q 52 105 118 120 T 182 145 L 0 145 Z" fill="#1156D0" />
                      <rect x="16" y="18" width="88" height="22" rx="2" fill="#fff" stroke={card.s1} strokeWidth="1" />
                      <text x="60" y="32" textAnchor="middle" fontSize="10" fill="#1D3557">{card.l1}</text>
                      <rect x="150" y="106" width="82" height="22" rx="2" fill="#fff" stroke={card.s2} strokeWidth={card.sw2} />
                      <text x="191" y="120" textAnchor="middle" fontSize="10" fontWeight={card.key === 'candidate' ? '600' : '400'} fill={card.c2}>{card.l2}</text>
                    </svg>
                    <p className={`text-xs font-normal ${card.capColor}`}>{card.cap}</p>
                  </div>
                ))}
              </div>
            )}

            <figcaption className="mt-4 pt-3 border-t border-[#D9D9D9] text-[10px] font-mono font-normal tracking-[0.08em] text-stone-500 leading-relaxed">
              A fictional teaching graphic drawn for the portfolio. It shows one review exception, not an actual production output or approval record.
            </figcaption>
          </SurfaceCard>
        </figure>
      </section>

      {/* Module 04: Outcome & limits */}
      <section className="border-l-[3px] border-[#1A824E] pl-4 md:pl-7">
        <div className="mb-5">
          <ModuleHeader
            index="04"
            kicker="Case Study"
            title="Outcome & limits"
            accentBg="bg-[#1A824E]"
            kickerColor="text-[#17633D]"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SurfaceCard className="p-5">
            <div className="font-mono text-[10px] font-normal text-[#17633D] uppercase tracking-[0.16em] mb-2">Outcome</div>
            <p className="text-sm font-normal text-stone-700 leading-relaxed">
              The localization project was completed. Batch processing could produce candidate edits and the exception path gave reviewers a way to correct misses.
            </p>
          </SurfaceCard>
          <div className="bg-[#F5F5F0]/90 border border-[#D9D9D9] rounded-sm p-5">
            <div className="font-mono text-[10px] font-normal text-stone-500 uppercase tracking-[0.16em] mb-2">
              Explicit Limits
            </div>
            <p className="text-sm font-normal text-stone-600 leading-relaxed">
              A tested transfer path does not prove every integration went live, and candidate counts are not approval counts.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ================================================================
 * 03. OPENSCIED SLIDE REDESIGN — VISUAL DESIGN & REUSABLE LAYOUTS
 * ================================================================ */
const OpenSciEdCaseStudy: React.FC = () => {
  const [showZones, setShowZones] = useState(true);

  return (
    <div className="space-y-14">
      {/* Module 01: Before & After */}
      <section className="border-l-[3px] border-[#EB431D] pl-4 md:pl-7">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <ModuleHeader
            index="01"
            kicker="Before & After"
            title="Give each slide one clear job"
            accentBg="bg-[#EB431D]"
            kickerColor="text-[#EB431D]"
          />
          <label className="flex items-center gap-2 bg-white/80 border border-[#D9D9D9] rounded-sm px-3 py-1.5 font-mono text-[11px] font-normal text-[#1D3557] select-none cursor-pointer">
            <input
              type="checkbox"
              checked={showZones}
              onChange={(e) => setShowZones(e.target.checked)}
              className="accent-[#EB431D]"
            />
            <span>Show Layout Rules Overlay</span>
          </label>
        </div>

        <p className="text-sm font-normal text-stone-700 mb-5 leading-relaxed">
          The redesign gives the learning question, the visual and the discussion prompt a predictable order.
        </p>

        <figure>
          <SurfaceCard className="p-5 md:p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* BEFORE */}
              <div className="bg-white border border-[#D9D9D9] border-t-2 border-t-stone-400 rounded-sm p-4">
                <div className="flex items-center justify-between mb-3 font-mono text-[11px] font-normal">
                  <span className="text-stone-500 uppercase tracking-[0.14em]">BEFORE</span>
                  <span className="text-stone-400">Instructions compete for attention</span>
                </div>
                <svg viewBox="0 0 332 187" className="w-full h-auto rounded-sm border border-[#E5E5E5] block" aria-label="Before: activity directions, image, and prompt compete for attention">
                  <rect width="332" height="187" fill="#FFFFFF" />
                  <text x="16" y="24" fontSize="11" fontWeight="600" fill="#484B51">Water and the environment</text>
                  <text x="16" y="37" fontSize="7.5" fill="#777A80">Read, observe, take notes and discuss with a partner.</text>
                  <rect x="16" y="47" width="184" height="86" rx="2" fill="#E8E7E4" />
                  <text x="24" y="63" fontSize="7.5" fill="#484B51">1. Review the prior lesson.</text>
                  <text x="24" y="79" fontSize="7.5" fill="#484B51">2. Think about puddles after rain.</text>
                  <text x="24" y="95" fontSize="7.5" fill="#484B51">3. Write what you think changed.</text>
                  <text x="24" y="111" fontSize="7.5" fill="#484B51">4. Turn to a partner and discuss.</text>
                  <rect x="208" y="47" width="108" height="86" rx="2" fill="#E8E7E4" />
                  <rect x="216" y="57" width="92" height="54" fill="#D5D8DC" />
                  <ellipse cx="262" cy="96" rx="26" ry="7" fill="#9AA5B1" />
                  <circle cx="288" cy="70" r="7" fill="#B0B7BF" />
                  <text x="262" y="124" textAnchor="middle" fontSize="6.5" fill="#6E7278">Figure 1.2 (squeezed)</text>
                  <rect x="16" y="141" width="300" height="32" rx="2" fill="#F2F1EE" stroke="#DFDDD8" />
                  <text x="24" y="154" fontSize="7" fontWeight="600" fill="#5A5D63">Discussion question:</text>
                  <text x="24" y="165" fontSize="7" fill="#6E7278">What changed after the sun came out?</text>
                </svg>
              </div>

              {/* AFTER */}
              <div className="bg-white border border-[#D9D9D9] border-t-2 border-t-[#EB431D] rounded-sm p-4">
                <div className="flex items-center justify-between mb-3 font-mono text-[11px] font-normal">
                  <span className="text-[#EB431D] uppercase tracking-[0.14em]">AFTER</span>
                  <span className="text-[#1D3557]">The question leads the slide</span>
                </div>
                <svg viewBox="0 0 332 187" className="w-full h-auto rounded-sm border border-[#E5E5E5] block" aria-label="After: one headline, focal diagram, and distinct discussion area">
                  <rect width="332" height="187" fill="#F5F5F0" />
                  <rect width="332" height="22" fill="#EB431D" />
                  <text x="16" y="14" fontSize="7.5" fontWeight="400" letterSpacing="1.4" fill="#FFFFFF" fontFamily="'JetBrains Mono', monospace">OBSERVE / DISCUSS</text>
                  <text x="16" y="45" fontSize="15" fontWeight="600" fill="#1D3557">Where did the puddle go?</text>
                  <text x="16" y="58" fontSize="8" fill="#57534E">Use the diagram to explain what changed.</text>
                  <rect x="16" y="68" width="184" height="104" rx="3" fill="#FBE9DF" />
                  <circle cx="164" cy="94" r="14" fill="#EB431D" />
                  <ellipse cx="92" cy="144" rx="46" ry="12" fill="#1156D0" opacity="0.82" />
                  <path d="M 86 130 C 82 114 90 102 102 92" fill="none" stroke="#1D3557" strokeWidth="2" strokeDasharray="3 2" />
                  <polygon points="105,89 97,91 102,97" fill="#1D3557" />
                  <path d="M 106 132 C 102 118 110 108 120 98" fill="none" stroke="#1D3557" strokeWidth="2" strokeDasharray="3 2" />
                  <polygon points="123,95 115,97 120,103" fill="#1D3557" />
                  <rect x="208" y="68" width="108" height="104" rx="3" fill="#FBE9DF" />
                  <text x="218" y="86" fontSize="7.5" fontWeight="400" letterSpacing="1.2" fill="#EB431D" fontFamily="'JetBrains Mono', monospace">DISCUSS</text>
                  <text x="218" y="104" fontSize="9.5" fontWeight="600" fill="#1D3557">What changed</text>
                  <text x="218" y="117" fontSize="9.5" fontWeight="600" fill="#1D3557">after the sun</text>
                  <text x="218" y="130" fontSize="9.5" fontWeight="600" fill="#1D3557">came out?</text>

                  <g style={{ opacity: showZones ? 1 : 0, transition: 'opacity 220ms ease' }}>
                    <rect x="11" y="28" width="310" height="35" rx="2" fill="none" stroke="#1156D0" strokeWidth="1.2" strokeDasharray="4 2" />
                    <rect x="242" y="28" width="79" height="13" fill="#1156D0" />
                    <text x="281.5" y="37" textAnchor="middle" fontSize="6.5" fontWeight="400" fill="#FFFFFF" fontFamily="'JetBrains Mono', monospace">01 QUESTION</text>

                    <rect x="14" y="66" width="188" height="108" rx="2" fill="none" stroke="#1A824E" strokeWidth="1.2" strokeDasharray="4 2" />
                    <rect x="14" y="66" width="74" height="13" fill="#1A824E" />
                    <text x="51" y="75" textAnchor="middle" fontSize="6.5" fontWeight="400" fill="#FFFFFF" fontFamily="'JetBrains Mono', monospace">02 VISUAL SLOT</text>

                    <rect x="206" y="66" width="112" height="108" rx="2" fill="none" stroke="#EB431D" strokeWidth="1.2" strokeDasharray="4 2" />
                    <rect x="242" y="161" width="76" height="13" fill="#EB431D" />
                    <text x="280" y="170" textAnchor="middle" fontSize="6.5" fontWeight="400" fill="#FFFFFF" fontFamily="'JetBrains Mono', monospace">03 CUE SLOT</text>
                  </g>
                </svg>
              </div>
            </div>

            <figcaption className="mt-4 pt-3 border-t border-[#D9D9D9] text-[10px] font-mono font-normal tracking-[0.08em] text-stone-500 leading-relaxed">
              Both slides are independently drawn using fictional content. They demonstrate the layout logic, not a reproduction of OpenSciEd’s original slides.
            </figcaption>
          </SurfaceCard>
        </figure>
      </section>

      {/* Module 02: Reusable Rules & Transformation */}
      <section className="border-l-[3px] border-[#1156D0] pl-4 md:pl-7">
        <div className="mb-6">
          <ModuleHeader
            index="02"
            kicker="Case Study"
            title="From one redesign to a reusable template"
            accentBg="bg-[#1156D0]"
            kickerColor="text-[#1156D0]"
          />
        </div>

        <p className="text-[15px] font-normal text-stone-700 leading-[1.8] mb-6">
          I redesigned existing science lesson slides and translated recurring layout decisions into rules: a clear opening question, consistent space for visuals, and a predictable place for the activity or discussion cue.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {[
            ['RULE 01', 'Clear opening question', 'Lead every slide with one clear learning question at the top.', 'border-t-[#1156D0]', 'text-[#1156D0]'],
            ['RULE 02', 'Consistent visual space', 'Reserve a dedicated focal slot for diagrams instead of squeezing them beside directions.', 'border-t-[#1A824E]', 'text-[#1A824E]'],
            ['RULE 03', 'Predictable cue', 'Keep the activity or discussion prompt in one predictable position across lessons.', 'border-t-[#EB431D]', 'text-[#EB431D]'],
          ].map(([kicker, heading, desc, border, text]) => (
            <SurfaceCard key={kicker} className={`p-5 border-t-2 ${border}`}>
              <div className={`font-mono text-[10px] font-normal tracking-[0.16em] mb-1.5 ${text}`}>{kicker}</div>
              <h3 className="text-[15px] font-semibold text-[#1D3557] mb-1">{heading}</h3>
              <p className="text-sm font-normal text-stone-600 leading-relaxed">{desc}</p>
            </SurfaceCard>
          ))}
        </div>

        <div className="bg-[#EB431D]/[0.06] border border-[#EB431D]/25 border-t-2 border-t-[#EB431D] rounded-sm p-5">
          <div className="font-mono text-[10px] font-normal text-[#EB431D] tracking-[0.16em] uppercase mb-3">
            Repeatable Transformation
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            {[
              ['01', 'Extract slide content'],
              ['02', 'Choose layout by purpose'],
              ['03', 'Render the redesign'],
              ['04', 'Compare and review'],
            ].map(([num, label]) => (
              <div key={num} className="bg-white/85 rounded-sm p-3 border border-[#D9D9D9]">
                <div className="font-mono font-normal text-[#EB431D] mb-1">{num}</div>
                <div className="font-medium text-[#1D3557]">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Module 03: Handoff & Limits */}
      <section className="border-l-[3px] border-[#1A824E] pl-4 md:pl-7">
        <div className="mb-5">
          <ModuleHeader
            index="03"
            kicker="Handoff & Limits"
            title="Documentation & visual QA handoff"
            accentBg="bg-[#1A824E]"
            kickerColor="text-[#17633D]"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SurfaceCard className="p-5">
            <div className="font-mono text-[10px] font-normal text-[#17633D] uppercase tracking-[0.16em] mb-2">
              Design &amp; Handoff
            </div>
            <p className="text-sm font-normal text-stone-700 leading-relaxed">
              I iterated the templates in review, documented how to apply the rules, and handed off the visual QA guidance to engineering.
            </p>
          </SurfaceCard>
          <div className="bg-[#F5F5F0]/90 border border-[#D9D9D9] rounded-sm p-5">
            <div className="font-mono text-[10px] font-normal text-stone-500 uppercase tracking-[0.16em] mb-2">
              Explicit Limits
            </div>
            <p className="text-sm font-normal text-stone-600 leading-relaxed">
              This case presents my design and handoff contribution, not ownership of engineering delivery or a claim about measured learning outcomes.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export const FeaturedCaseBody: React.FC<{ itemId: string }> = ({ itemId }) => {
  if (itemId === 'ai-vast') return <VastCaseStudy />;
  if (itemId === 'ai-image-localization') return <LocalizationCaseStudy />;
  if (itemId === 'ai-openscied') return <OpenSciEdCaseStudy />;
  return null;
};
