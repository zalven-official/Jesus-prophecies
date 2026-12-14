import type { Prophecy } from '@/types/prophecy';

import { estimateGap } from '@/lib/dates';
import { IDENTIFIED_AS_GOD } from '@/lib/identity';
import { FEATURED } from '@/lib/intro';

export function ProphecyCard({ prophecy }: { prophecy: Prophecy }) {
  const verse = FEATURED.find(({ id }) => id === prophecy.id);
  const gap = estimateGap(prophecy);
  const asGod = IDENTIFIED_AS_GOD[prophecy.id];
  // These are still awaited, so the gap is only to the New Testament.
  const awaited = prophecy.category === 'Second Coming & Future Reign';

  return (
    <article className="space-y-2 rounded-2xl border border-white/20 bg-black/90 p-4 text-left shadow-2xl shadow-violet-500/20">
      <h2 className="text-base font-bold">{prophecy.prophecy_title}</h2>
      <p className="text-xs">
        <span className="text-amber-300">
          {prophecy.old_testament_references.join(', ')}
        </span>
        {' → '}
        <span className="text-sky-300">
          {prophecy.new_testament_references.join(', ')}
        </span>
      </p>
      {verse ? (
        <blockquote className="text-sm text-amber-100 italic">
          “{verse.verse}” <cite className="text-xs not-italic">(KJV)</cite>
        </blockquote>
      ) : (
        <p className="text-sm text-neutral-300">
          {prophecy.old_testament_summary}
        </p>
      )}
      <p className="text-sm">
        <strong className="text-sky-300">Why it is a prophecy: </strong>
        {prophecy.fulfillment_explanation}
      </p>
      {asGod ? (
        <p className="text-sm">
          <strong className="text-amber-300">Identified as God: </strong>
          {asGod}
        </p>
      ) : null}
      <div className="space-y-1 border-t border-white/15 pt-2 text-xs">
        <p className="font-bold text-rose-300">What critics say</p>
        <ul className="space-y-1 text-neutral-300">
          {prophecy.critical_review.objections.map(({ from, objection }) => (
            <li key={objection}>
              <strong className="text-neutral-100">{from}: </strong>
              {objection}
            </li>
          ))}
        </ul>
        <p>
          <strong className="text-emerald-300">Reply: </strong>
          {prophecy.critical_review.response}
        </p>
      </div>
      {gap ? (
        <p className="border-t border-white/15 pt-2 text-sm">
          <strong>
            About {gap.years.toLocaleString('en-US')} years before{' '}
            {awaited ? 'the New Testament' : 'Jesus'}
          </strong>{' '}
          <span className="text-neutral-400">(estimated)</span>
          <span className="block text-xs text-neutral-500">
            Written around {gap.written.toLocaleString('en-US')} BC, by
            traditional dating
          </span>
        </p>
      ) : null}
      <p className="text-xs text-neutral-500">
        {prophecy.prophecy_type} · {prophecy.classification_confidence}{' '}
        confidence · {prophecy.nt_use}
      </p>
    </article>
  );
}
