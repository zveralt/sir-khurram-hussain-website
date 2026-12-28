"use client";

import { Mail, Phone } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { Khatam } from "@/components/page/Khatam";
import { SegmentedControl } from "@/components/widgets";
import { LIBRARY_TITLES, SKH_BOOKS_URL, type LibraryTitle } from "@/lib/library";
import { siteConfig } from "@/lib/site-config";

const { phoneDisplay, phoneTel, email } = siteConfig.contact;

type Series = LibraryTitle["series"];

const COVER: Record<Series, [string, string]> = {
  "Qur'an": ["#1c5fe0", "#0a2a78"],
  Seerah: ["#2c78c8", "#0c3464"],
  Hadith: ["#3a55c4", "#141f66"],
  History: ["#36699a", "#0e2a4c"],
  "Faith & Practice": ["#0f72c9", "#062e63"],
  Examination: ["#26406e", "#081630"],
};

const FILTERS = (["all", ...Object.keys(COVER)] as ("all" | Series)[]).map((value) => ({
  value,
  label: value === "all" ? "All" : value,
}));

export function Shelf() {
  const [filter, setFilter] = useState<"all" | Series>("all");
  const books = filter === "all" ? LIBRARY_TITLES : LIBRARY_TITLES.filter((b) => b.series === filter);

  return (
    <>
      <div className="pg-shelf__filters">
        <SegmentedControl ariaLabel="Filter books by topic" value={filter} onChange={setFilter} options={FILTERS} />
      </div>
      <ul className="pg-shelf">
        {books.map((b) => {
          const [a, z] = COVER[b.series];
          return (
            <li key={b.no}>
              <a
                href={SKH_BOOKS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="pg-book"
                style={{ "--book-a": a, "--book-b": z } as CSSProperties}
              >
                <Khatam />
                <span className="pg-book__series">{b.series}</span>
                <h3 className="pg-book__title">{b.title.replace(" — ", ": ")}</h3>
                <span className="pg-book__no" aria-hidden>
                  {b.no}
                </span>
                <span className="sr-only">, opens SKH’s books and notes page</span>
              </a>
            </li>
          );
        })}
        {filter === "all" ? (
          <li className="pg-shelf__ask">
            <div className="widget-glass-card">
              <h3>Want a copy?</h3>
              <p>Ask SKH for the price and what is in stock. Tell them the title or its number.</p>
              <ul>
                <li>
                  <a href={`tel:${phoneTel}`}>
                    <Phone strokeWidth={1.6} aria-hidden />
                    <span>
                      Call SKH <small>{phoneDisplay}</small>
                    </span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${email}`}>
                    <Mail strokeWidth={1.6} aria-hidden />
                    <span>
                      Email SKH <small>{email}</small>
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </li>
        ) : null}
      </ul>
    </>
  );
}
