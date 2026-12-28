"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { TopicMap } from "@/components/page/TopicMap";
import { SectionScene } from "@/components/ui/SectionScene";
import { useSectionInView } from "@/hooks/useSectionInView";
import { GlassCard, SectionHeader, SegmentedControl } from "@/components/widgets";
import { subtopicChipsForNode } from "@/data/syllabus-2058";
import {
  SYLLABUS_CATEGORY_FILTERS,
  categoryForNode,
  categoryLabel,
  type SyllabusCategoryKey,
} from "@/lib/syllabus-categories";
import { SYLLABUS_NODES, type SyllabusNode } from "@/lib/syllabus";

export function SyllabusSection() {
  const { sectionRef, inView } = useSectionInView();
  const [filter, setFilter] = useState<SyllabusCategoryKey>("all");
  const [mapView, setMapView] = useState(false);

  const nodes = useMemo(() => {
    if (filter === "all") return SYLLABUS_NODES;
    return SYLLABUS_NODES.filter((n) => categoryForNode(n) === filter);
  }, [filter]);

  return (
    <section
      ref={sectionRef}
      id="syllabus"
      className={`section-anchor section-premium syllabus-section${inView ? " section-premium--inview" : ""}`}
    >
      <SectionScene />
      <div className="shell section-premium__shell py-20 lg:py-28">
        <SectionHeader
          eyebrow="Syllabus"
          title="Nine fields."
          titleLine2="One subject."
          emphasis="gradient"
          lede="Everything Cambridge 2058 asks for, split across two papers, with a companion book for each topic."
        />

        <div className="syllabus-section__toolbar mt-10">
          <SegmentedControl
            ariaLabel="Syllabus category"
            value={filter}
            onChange={setFilter}
            options={SYLLABUS_CATEGORY_FILTERS.map((c) => ({ value: c.key, label: c.label }))}
          />
          <button
            type="button"
            className="btn btn-ghost text-sm min-h-10"
            aria-pressed={mapView}
            onClick={() => setMapView((v) => !v)}
          >
            {mapView ? "Card view" : "Map view"}
          </button>
        </div>

        {mapView ? (
          <TopicMap />
        ) : (
          <ul className="syllabus-section__cards">
            {nodes.map((node) => (
              <li key={node.id}>
                <SyllabusTopicCard node={node} />
              </li>
            ))}
          </ul>
        )}

      </div>
    </section>
  );
}

function SyllabusTopicCard({ node }: { node: SyllabusNode }) {
  const cat = categoryForNode(node);
  const chips = subtopicChipsForNode(node.id, node.companions);
  const chipCount = chips.length;

  return (
    <GlassCard className="syllabus-topic-card" padding="md">
      <div className="flex items-start justify-between gap-2">
        <span className="syllabus-topic-card__index">{node.n}</span>
        <span className="syllabus-topic-card__count">
          {chipCount} {chipCount === 1 ? "topic" : "topics"}
        </span>
      </div>
      <h3 className="syllabus-topic-card__title">{node.title}</h3>
      <p className="syllabus-topic-card__intro">{node.intro}</p>
      <div className="syllabus-topic-card__chips">
        {chips.map((chip) => (
          <ChipLink key={chip} chip={chip} category={categoryLabel(cat)} companion={chip} />
        ))}
      </div>
    </GlassCard>
  );
}

function ChipLink({ chip, category, companion }: { chip: string; category: string; companion: string }) {

  return (
    <span className="syllabus-chip-wrap relative inline-flex max-w-full">
      <Link href="/library#books" className="syllabus-chip-btn" title={`Open ${companion} in library`}>
        {chip}
      </Link>
      <span className="syllabus-chip-tooltip" role="tooltip">
        <span className="font-mono text-[0.6rem] uppercase tracking-widest text-muted">{category}</span>
        <span className="mt-1 block text-fg">{companion}</span>
      </span>
    </span>
  );
}
