import { ArrowUpRight } from 'lucide-react';
import amazonOffers from '@/app/config/amazonOffers.json';
import practiceBooks from '@/app/config/subjectPracticeBooks.json';

export function getSubjectPracticeBooks(subjects: Iterable<string>) {
  const names = new Set(subjects);
  return practiceBooks.filter((book) => book.subjects.some((subject) => names.has(subject)));
}

export function SubjectPracticeOffers({ books }: { books: typeof practiceBooks }) {
  if (books.length === 0) return null;

  const single = books.length === 1;

  return (
    <aside data-subject-practice aria-label="科目別の予想問題集・広告" className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-3 sm:px-4">
      <h2 className="mb-2 text-sm font-semibold text-emerald-950">
        {single ? 'この科目の予想問題集' : '科目別の予想問題集'} <span className="ml-2 text-xs font-normal text-gray-600">広告</span>
      </h2>
      <ul className={single ? 'list-none' : 'grid list-none grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-5'}>
        {books.map((book) => (
          <li key={book.subject}>
            <a
              href={`${amazonOffers.origin}/dp/${book.asin}/ref=nosim?tag=${amazonOffers.tag}`}
              rel="sponsored"
              aria-label={`${book.publisher} ${book.title}をAmazonで見る`}
              className={`flex h-full min-w-0 justify-between gap-2 rounded-md border border-emerald-200 bg-white px-3 py-2 text-emerald-950 hover:border-emerald-700 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 ${single ? 'flex-col items-start border-l-4 border-l-emerald-700 sm:flex-row sm:items-center' : 'items-center'}`}
            >
              <div className="min-w-0">
                <span className="block text-sm font-semibold leading-snug">{single ? `${book.publisher} ${book.title}` : book.subject}</span>
                <span className="mt-1 block text-xs leading-relaxed text-gray-700">
                  {single ? `オリジナル${book.sets}回分。${book.description}` : `${book.publisher}・${book.sets}回分`}
                </span>
              </div>
              <span aria-hidden="true" className="flex shrink-0 items-center gap-1 text-xs font-semibold text-emerald-900">
                {single && <span>Amazonで見る</span>}
                <ArrowUpRight className="size-4" />
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs leading-relaxed text-gray-600">{amazonOffers.disclosure}</p>
    </aside>
  );
}
