import { PRICE_LABELS, PRICING, formatPrice, hasBasic, type OfferId } from "../../data/pricing";
import { useLanguage } from "../Translations/useLanguage";

export const PriceTable = ({ id, action }: { id: OfferId; action?: React.ReactNode }) => {
  const { lang } = useLanguage();
  const t = PRICE_LABELS[lang];
  const { per, tiers } = PRICING[id];
  const showBasic = hasBasic(id);
  const price = (value?: number) => (value === undefined ? "—" : formatPrice(value, lang));

  return (
    <div>
      <table className="w-full text-sm text-left md:text-base">
        <thead>
          <tr className="text-xs tracking-[0.15em] uppercase text-muted border-b border-subtle">
            <th className="py-3 pr-3 font-semibold">{t.guests}</th>
            {showBasic && <th className="py-3 pr-3 font-semibold">Basic</th>}
            <th className="py-3 font-semibold">Premium</th>
          </tr>
        </thead>
        <tbody>
          {tiers.map((tier) => (
            <tr key={tier.group[lang]} className="border-b border-subtle text-heading">
              <td className="py-4 pr-3 text-muted">{tier.group[lang]}</td>
              {tier.premium === undefined ? (
                <td className="py-4" colSpan={showBasic ? 2 : 1}>
                  {t.individual}
                </td>
              ) : (
                <>
                  {showBasic && <td className="py-4 pr-3">{price(tier.basic)}</td>}
                  <td className="py-4">{price(tier.premium)}</td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex flex-wrap items-baseline justify-between gap-4 mt-4 text-sm">
        <p className="text-muted">{t[per]}</p>
        {action}
      </div>
    </div>
  );
};
