interface LegalSection {
  heading?: string;
  paragraphs: string[];
  list?: string[];
}

interface LegalDocumentProps {
  sections: LegalSection[];
}

export function LegalDocument({ sections }: LegalDocumentProps) {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {sections.map((section, index) => (
        <article key={index} className="glass-panel rounded-2xl p-8 md:p-10">
          {section.heading && (
            <h2 className="font-syne text-xl md:text-2xl font-bold text-white mb-4">
              {section.heading}
            </h2>
          )}
          <div className="space-y-4 font-space text-gray-300 text-sm md:text-base leading-relaxed">
            {section.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
            {section.list && (
              <ul className="space-y-2 pt-1">
                {section.list.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--cyan)] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
