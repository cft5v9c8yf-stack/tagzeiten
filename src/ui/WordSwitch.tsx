import { Link } from 'react-router';
import { useSelectedDate, withDate } from '../app/useSelectedDate';

/** Under the tab "Wort": the Bible (reading plan), the teaching (catechism, confessions) and the books one reads, side by side. */
export function WordSwitch({ current }: { current: 'bible' | 'teaching' | 'books' }) {
  const { date, isToday } = useSelectedDate();
  const items = [
    { key: 'bible', label: 'Bibel', to: '/bibel' },
    { key: 'teaching', label: 'Lehre', to: '/katechismus' },
    { key: 'books', label: 'Bücher', to: '/buecher' },
  ] as const;
  return (
    <>
      <h2 className="visually-hidden">Wort</h2>
      <nav className="seg word-switch" aria-label="Bibel, Lehre oder Bücher">
        {items.map((it) => (
          <Link key={it.key} to={withDate(it.to, date, isToday)} aria-current={it.key === current ? 'page' : undefined}>
            {it.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
