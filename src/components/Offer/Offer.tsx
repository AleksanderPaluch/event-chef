import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { PRICING, fromPrice, minPrice } from "../../data/pricing";
import { Button } from "../Button/Button";
import { PriceTable } from "../PriceTable/PriceTable";
import { OfferTranslations, type OfferData } from "../Translations/OfferTranslations";
import { useLanguage } from "../Translations/useLanguage";

const AccordionItem = ({
  offer,
  index,
  isOpen,
  onToggle,
}: {
  offer: OfferData;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) => {
  const { lang } = useLanguage();
  const t = OfferTranslations[lang];

  return (
    <div className="border-b border-subtle">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex items-center justify-between w-full gap-6 py-6 text-left group"
      >
        <div className="flex items-baseline gap-6">
          <span className="w-4 text-xs text-ghost tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <p className="text-2xl font-light tracking-tight md:text-3xl text-heading">
              {offer.title}
            </p>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-accent mt-1">
              {offer.callout}
            </p>
          </div>
        </div>

        <div className="flex items-center flex-shrink-0 gap-4 md:gap-8">
          {!isOpen && (
            <span className="text-sm font-medium text-heading">
              {fromPrice(minPrice(offer.id), PRICING[offer.id].per, lang)}
            </span>
          )}
          <div className="relative flex-shrink-0 w-5 h-5">
            <span className="absolute left-0 w-full h-px transition-colors -translate-y-1/2 top-1/2 bg-zinc-700 dark:bg-zinc-500 group-hover:bg-zinc-900 dark:group-hover:bg-zinc-100" />
            <motion.span
              animate={{ scaleY: isOpen ? 0 : 1, opacity: isOpen ? 0 : 1 }}
              transition={{ duration: 0.2 }}
              className="absolute top-0 w-px h-full -translate-x-1/2 left-1/2 bg-zinc-400 dark:bg-zinc-700 group-hover:bg-zinc-900 dark:group-hover:bg-zinc-100"
            />
          </div>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-1 gap-10 pt-2 pb-10 md:pl-10 md:grid-cols-3 md:gap-16">
              <div className="md:col-span-2">
                <PriceTable id={offer.id} />
              </div>

              <div className="flex flex-col justify-between gap-8">
                <div>
                  <p className="text-xs tracking-[0.15em] font-semibold uppercase text-muted py-3">
                    {t.includes}
                  </p>
                  <ul className="mt-2 space-y-2">
                    {offer.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-body">
                        <span className="text-green-800">✔</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="text-sm md:self-end">
                  <Button variant="page" order text={t.cta} />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const Offer = () => {
  const { lang } = useLanguage();
  const t = OfferTranslations[lang];
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="offer" className="section-padding">
      <div className="mb-16">
          <h2 className="mb-6 text-4xl font-light tracking-tight md:text-5xl text-heading">
            {t.heading}
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-muted">{t.description}</p>
      </div>

      <div className="border-t border-subtle">
        {t.offers.map((offer, i) => (
          <AccordionItem
            key={offer.id}
            offer={offer}
            index={i}
            isOpen={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? null : i)}
          />
        ))}
      </div>
    </section>
  );
};
