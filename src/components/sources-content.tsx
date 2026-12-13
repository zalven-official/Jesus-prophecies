import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

import report from '../../README.md?raw';
import pdf from '../assets/Messianic prophecy dataset audit and expansion report.pdf?url';

// The report names its charts by repository path; the build renames the files.
const CHARTS = import.meta.glob<string>('../assets/report/*.png', {
  eager: true,
  import: 'default',
  query: '?url',
});

const LINK = 'text-sky-300 underline underline-offset-2 hover:text-white';

export default function SourcesContent() {
  return (
    <div className="space-y-8 text-sm leading-relaxed text-neutral-300">
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-white">
          What supports the other claims on this page
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-white">The probability figures</strong> are
            from Peter W. Stoner,{' '}
            <a
              className={LINK}
              href="https://sciencespeaks.dstoner.net/Christ_of_Prophecy.html"
              rel="noreferrer"
              target="_blank"
            >
              <cite>Science Speaks</cite>, chapter 3
            </a>
            : 1 in 10<sup>17</sup> for eight prophecies and 1 in 10
            <sup>157</sup> for 48. The odds for the eight were estimated by
            college classes and adjusted by Stoner. They are estimates, not
            measurements.
          </li>
          <li>
            <strong className="text-white">The year gaps</strong> are estimates
            from traditional dates for when each book was written, counted to
            about AD 30. Many scholars date some books later. The report below
            does not cover dating.
          </li>
          <li>
            <strong className="text-white">Verse quotations</strong> are from
            the King James Version.
          </li>
        </ul>
      </section>

      <section className="space-y-3 border-t border-white/15 pt-6">
        <p>
          The dataset behind the chart is documented below, also available{' '}
          <a className={LINK} href={pdf} rel="noreferrer" target="_blank">
            as a PDF
          </a>
          .
        </p>
        <Markdown
          components={{
            a: ({ children, href }) => (
              <a className={LINK} href={href} rel="noreferrer" target="_blank">
                {children}
              </a>
            ),
            code: ({ children }) => (
              <code className="rounded bg-white/10 px-1 wrap-break-word">
                {children}
              </code>
            ),
            h1: ({ children }) => (
              <h2 className="mb-2 text-xl font-bold text-white">{children}</h2>
            ),
            h2: ({ children }) => (
              <h3 className="mt-8 mb-3 text-lg font-bold text-white">
                {children}
              </h3>
            ),
            h3: ({ children }) => (
              <h4 className="mt-5 mb-2 font-bold text-white">{children}</h4>
            ),
            img: ({ alt, src }) => (
              <img
                alt={alt}
                className="my-4 w-full rounded-lg bg-white"
                loading="lazy"
                src={CHARTS[String(src).replace('src/', '../')]}
              />
            ),
            ol: ({ children }) => (
              <ol className="my-3 list-decimal space-y-1 pl-5">{children}</ol>
            ),
            p: ({ children }) => <p className="my-3">{children}</p>,
            table: ({ children }) => (
              <div className="my-4 overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  {children}
                </table>
              </div>
            ),
            td: ({ children }) => (
              <td className="border border-white/15 px-2 py-1 align-top">
                {children}
              </td>
            ),
            th: ({ children }) => (
              <th className="border border-white/15 bg-white/10 px-2 py-1">
                {children}
              </th>
            ),
            ul: ({ children }) => (
              <ul className="my-3 list-disc space-y-1 pl-5">{children}</ul>
            ),
          }}
          remarkPlugins={[remarkGfm]}
        >
          {report}
        </Markdown>
      </section>
    </div>
  );
}
