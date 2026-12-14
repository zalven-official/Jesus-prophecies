import { useEffect, useState } from 'react';

type FinaleProps = {
  onClose: () => void;
  total: number;
};

/** The ending takes itself away after this long. */
const SHOWN_FOR = 20_000;

/** Matches the length of the finale-out animation. */
const LEAVING_FOR = 1_400;

export function Finale({ onClose, total }: FinaleProps) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const timer = setTimeout(
      () => (leaving ? onClose() : setLeaving(true)),
      leaving ? LEAVING_FOR : SHOWN_FOR - LEAVING_FOR,
    );

    return () => clearTimeout(timer);
  }, [leaving, onClose]);

  return (
    <section
      aria-label="Conclusion"
      className={`pointer-events-none absolute inset-0 flex items-center justify-center overflow-y-auto bg-black/80 px-4 pb-14 sm:bg-transparent sm:pb-28 ${leaving ? 'finale-out' : 'finale-in'}`}
    >
      <div className="pointer-events-auto max-w-3xl bg-[radial-gradient(closest-side,rgb(0_0_0/0.96)_62%,transparent)] px-2 py-4 text-center sm:px-24 sm:py-10">
        <p
          className="finale-in text-xs tracking-[0.35em] text-neutral-400 uppercase"
          style={delay(0.2)}
        >
          {total} connections · one person
        </p>
        <h1
          className="finale-in mt-3 text-4xl leading-tight font-black sm:text-5xl"
          style={delay(0.7)}
        >
          Jesus fulfills the Old Testament
        </h1>
        <p
          className="finale-in mx-auto mt-3 max-w-md text-sm text-neutral-300"
          style={delay(1.4)}
        >
          Direct and indirect links. Tap or hover over a line and check it for
          yourself.
        </p>
        <blockquote
          className="finale-in mx-auto mt-4 max-w-lg text-sm italic sm:text-base"
          style={delay(2.2)}
        >
          “Think not that I am come to destroy the law, or the prophets: I am
          not come to destroy, but to fulfil.”
          <cite className="mt-1 block text-xs text-neutral-400 not-italic">
            Jesus, Matthew 5:17 (KJV)
          </cite>
        </blockquote>
        <button
          className="finale-in mt-5 rounded-full border border-white/40 px-6 py-2 text-sm transition hover:border-white"
          onClick={() => setLeaving(true)}
          style={delay(2.8)}
          type="button"
        >
          Close
        </button>
      </div>
    </section>
  );
}

function delay(seconds: number) {
  return { animationDelay: `${seconds}s` };
}
