import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { caseStudies } from "@/content/case-studies";
import { base } from "@/content/site";
import { Mark } from "@/components/ui/Nav";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => caseStudies.map(({ slug }) => ({ slug }));
const find = async (p: Props["params"]) => { const { slug } = await p; return caseStudies.find((c) => c.slug === slug)!; };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await find(params);
  return {
    title: c.placeholder ? "Case study template" : `${c.client} case study`,
    description: c.summary,
    alternates: { canonical: `/case-studies/${c.slug}/` },
    robots: c.placeholder || base ? { index: false } : undefined,
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const c = await find(params);
  const blocks: [string, React.ReactNode][] = [
    ["The challenge", c.challenge],
    ["The strategy", c.strategy],
    ["What was done", <ul key="x" className="list-disc space-y-2 pl-6">{c.execution.map((e) => <li key={e}>{e}</li>)}</ul>],
    ["What it taught me", c.learning],
  ];
  return (
    <div className="paper-grid min-h-svh text-navy">
      <header className="gutter flex h-[4.75rem] items-center justify-between gap-4 bg-navy text-paper">
        <a href={`${base}/`} className="flex items-center gap-3 font-bold"><Mark />Hamza Yaqoob</a>
        <a href={`${base}/#case-studies`} className="link inline-flex items-center gap-2 font-semibold"><ArrowLeft size={18} aria-hidden />All case studies</a>
      </header>
      <main className="gutter py-16 md:py-28">
        {c.placeholder && <p className="mb-6 w-fit bg-yellow px-3 py-1.5 font-bold">Template, awaiting approved client data</p>}
        <h1 className={`type-xl w-fit ${c.placeholder ? "slot px-5 py-4 text-ink-soft" : ""}`} style={{ "--w": 104 } as React.CSSProperties}>{c.client}</h1>
        <p className="mt-8 max-w-2xl text-xl md:text-2xl">{c.summary}</p>
        <dl className="mt-14 grid border-2 border-navy sm:grid-cols-3">
          {[["Industry", c.industry], ["Market", c.market], ["Platforms", c.platforms.join(" and ")]].map(([k, v]) => (
            <div key={k} className="border-navy p-6 max-sm:not-last:border-b-2 sm:not-last:border-r-2"><dt className="text-ink-soft">{k}</dt><dd className="mt-1 text-xl font-bold">{v}</dd></div>
          ))}
        </dl>
        <section aria-label="Measured results" className="mt-20 bg-navy p-6 text-paper md:p-12">
          <h2 className="text-2xl font-bold md:text-3xl">Measured results</h2>
          <dl className="mt-10 grid gap-10 sm:grid-cols-3">
            {c.results.map((r) => (
              <div key={r.label} className="flex flex-col-reverse justify-end"><dt className="mt-3 text-lg text-mist">{r.label}{r.period && <span className="block">{r.period}</span>}</dt><dd className="text-7xl font-extrabold leading-none text-yellow md:text-8xl">{r.value}</dd></div>
            ))}
          </dl>
        </section>
        <div className="mt-20 space-y-14 md:mt-28 md:space-y-20">
          {blocks.map(([h, b]) => (
            <section key={h} className="grid gap-5 border-t-2 border-navy pt-6 md:grid-cols-12">
              <h2 className="text-2xl font-bold md:col-span-4 md:text-4xl">{h}</h2>
              <div className="text-lg leading-relaxed md:col-span-7 md:text-2xl md:leading-relaxed">{b}</div>
            </section>
          ))}
        </div>
        <a href={`${base}/#contact`} className="btn btn-navy mt-20"><span>Let’s Talk Growth</span></a>
      </main>
    </div>
  );
}
