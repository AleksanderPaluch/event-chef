import { PEOPLE_TABS, PRICED_PER_EVENT, PRICING, type OfferId } from "../../data/pricing";
import { OfferTranslations } from "../Translations/OfferTranslations";
import { useLanguage } from "../Translations/useLanguage";

export const PriceTable = ({ id }: { id: OfferId }) => {
  const { lang } = useLanguage();
  const t = OfferTranslations[lang];
  const unit = PRICED_PER_EVENT.includes(id) ? "" : ` ${t.personTab}`;
  const price = (value?: number) =>
    value === undefined ? "—" : `${value.toLocaleString("pl-PL")} zł${unit}`;
  const rows = PEOPLE_TABS.flatMap((group) => {
    const tier = PRICING[id][group];
    return tier ? [{ group, ...tier }] : [];
  });

  const hasBasic = rows.some((row) => row.basic !== undefined);

  return (
    <table className="w-full text-left">
      <thead>
        <tr className="text-xs tracking-[0.15em] uppercase text-muted border-b border-subtle">
          <th className="py-3 font-semibold">{lang === "pl" ? "Liczba gości" : "Guests"}</th>
          {hasBasic && <th className="py-3 font-semibold">Basic</th>}
          <th className="py-3 font-semibold">Premium</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.group} className="border-b border-subtle text-heading">
            <td className="py-4 text-muted">
              {row.group} {t.personSuffix}
            </td>
            {hasBasic && <td className="py-4">{price(row.basic)}</td>}
            <td className="py-4">{price(row.premium)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
