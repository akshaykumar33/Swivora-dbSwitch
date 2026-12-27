'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { CodeComparisonTabs } from '../components/CodeComparisonTabs';
import { LivePlayground } from '../components/LivePlayground';
import { CapabilityInspector } from '../components/CapabilityInspector';

const features = [
  {
    title: 'One schema for every database',
    text: 'Declare an entity once. MorphDB writes the PostgreSQL and MySQL tables and the MongoDB validation rules from it.',
    look: 'bg-cyber-emerald text-white sm:col-span-2 lg:row-span-2 min-h-[300px]',
    big: true,
  },
  { title: 'Queries become a tree', text: 'Each database gets its own compiler for the same query tree.', look: 'bg-[#f6d5e1] text-[#4b0a25]' },
  { title: 'Knows what each database can do', text: 'Checks for joins, savepoints and transactions before it runs.', look: 'bg-card text-slate-50 border border-card-border' },
  { title: 'Typed end to end', text: 'Types come straight from your schema, with no code generator.', look: 'bg-[#2f1a26] text-[#fbf4f8]' },
  { title: 'Tracks every change', text: 'Knows which records are new, clean or changed, and saves them together.', look: 'bg-[#e4dee9] text-[#26121d]' },
];

const wrap = 'mx-auto max-w-[1400px] px-4 sm:px-8';
const heading = 'text-3xl sm:text-5xl font-bold text-slate-50 max-w-[20ch]';

export default function LandingPage() {
  const reduce = useReducedMotion();
  return (
    <div className="space-y-24 pb-24">
      <section className={`${wrap} grid items-center gap-10 py-10 lg:min-h-[calc(100dvh-64px)] lg:grid-cols-[5fr_7fr] lg:gap-16`}>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="text-5xl font-bold leading-[1.02] text-slate-50 sm:text-6xl xl:text-7xl">
            Write once. Connect everywhere.
          </h1>
          <p className="mt-6 max-w-[40ch] text-lg leading-relaxed text-slate-400">
            One TypeScript schema and one query style for PostgreSQL, MongoDB, MySQL and SQLite.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/docs/getting-started" className="clay-accent inline-flex min-h-[52px] items-center rounded-xl px-7 font-semibold">
              Get Started
            </Link>
            <Link href="/docs/schema" className="inline-flex min-h-[52px] items-center rounded-xl border-2 border-cyber-emerald px-7 font-semibold text-cyber-emerald transition-colors hover:bg-cyber-emerald hover:text-white">
              Explore the schema
            </Link>
          </div>
        </motion.div>
        <div className="min-w-0">
          <CodeComparisonTabs />
        </div>
      </section>

      <section className={wrap}>
        <h2 className={heading}>Change the query, watch it translate</h2>
        <p className="mb-10 mt-4 max-w-[52ch] text-lg text-slate-400">Pick a database and edit the values to see the query MorphDB would send.</p>
        <LivePlayground />
      </section>

      <section className={wrap}>
        <h2 className={heading}>What MorphDB takes care of</h2>
        <ul className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <li key={feature.title} className={`flex flex-col justify-end rounded-[20px] p-6 ${feature.look}`}>
              <h3 className={feature.big ? 'text-3xl font-bold sm:text-4xl' : 'mt-14 text-xl font-bold'}>{feature.title}</h3>
              <p className={feature.big ? 'mt-3 max-w-[40ch] text-lg' : 'mt-2 leading-relaxed'}>{feature.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={wrap}>
        <CapabilityInspector />
      </section>
    </div>
  );
}
