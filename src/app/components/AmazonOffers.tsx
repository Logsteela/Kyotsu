import { ArrowUpRight } from 'lucide-react';
import amazonOffers from '@/app/config/amazonOffers.json';

type Offer = 'pack' | 'kindle';

export function AmazonOffers({ offers }: { offers: readonly Offer[] }) {
  const split = offers.length > 1;

  return (
    <aside data-amazon-offers aria-label="共通テスト対策・広告">
      <div className={split ? 'grid gap-3 xl:grid-cols-[3fr_2fr]' : undefined}>
        {offers.map((id) => {
          const offer = amazonOffers[id];
          const isPack = id === 'pack';

          return (
            <div
              key={id}
              className={`rounded-lg border px-4 py-3 sm:px-5 sm:py-4 ${isPack ? 'border-emerald-200 bg-emerald-50' : 'border-amber-200 bg-amber-50'}`}
            >
              <div className={split ? 'flex h-full flex-col items-start' : 'sm:flex sm:items-center sm:justify-between sm:gap-5'}>
                <div className={split ? 'flex-1' : undefined}>
                  <p className="mb-1 text-xs font-semibold text-gray-700">{offer.label} <span className="ml-2 font-normal text-gray-600">広告</span></p>
                  <h2 className="text-base font-bold leading-snug text-gray-900 sm:text-lg">{offer.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-gray-700">{offer.description}</p>
                  {offer.terms && <p className="mt-1 text-xs leading-relaxed text-gray-700">{offer.terms}</p>}
                </div>
                <a
                  href={`${amazonOffers.origin}${offer.path}?tag=${amazonOffers.tag}`}
                  rel="sponsored"
                  className={`mt-3 inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 ${split ? '' : 'sm:mt-0'} ${isPack ? 'bg-emerald-800 text-white hover:bg-emerald-900 focus-visible:outline-emerald-800' : 'border border-amber-800 bg-white text-amber-950 hover:bg-amber-100 focus-visible:outline-amber-800'}`}
                >
                  {offer.action}
                  <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-1.5 text-xs leading-relaxed text-gray-600">{amazonOffers.disclosure}</p>
    </aside>
  );
}
