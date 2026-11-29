import { scheduleFor } from '../../domain/schedule';
import { useEffect } from 'react';
import { Link } from 'react-router';
import { morningOrder, PETITION_MORNING } from '../../content/orders';
import { useSelectedDate, withDate } from '../../app/useSelectedDate';
import { useDay, useProfile, useStore, useStoreVersion, useToday } from '../../data/hooks';
import { THREE_KEYS, type Day } from '../../domain/model';
import { MARK_LABEL, MARK_SYMBOL, THREE_LABEL } from '../../domain/review';
import { Section } from '../../ui/Section';
import { ReadingRefs } from '../liturgy/MorningReading';
import { DayHeader } from './DayHeader';
import { DayArc } from './DayArc';
import { HabitsWeek } from './HabitsWeek';
import { Lookback } from './Lookback';
import { eveningClosed } from '../../domain/stats';
import { churchDay } from '../../domain/churchYear';
import { LutherRose } from '../../ui/LutherRose';
import { activeRun, hallModeIn, isInRun, runName, shortSpan } from '../../domain/winterArc';
import { canWrite, habitsOf } from '../../domain/desert';
import { weekdayOf } from '../../domain/dates';
import { weekIntent } from '../../domain/well';
import { SundayRest } from './SundayRest';
import { planRestsOn } from '../../domain/sundayReading';
import { todayOffer } from '../../domain/seasons';
import { TodaySeason } from '../desert/SeasonInvite';
import { Chevron } from '../../ui/Chevron';

function morningStatus(day: Day, dogmatik: boolean, petition: boolean): string {
  if (day.morning.done) return 'abgeschlossen';
  const order = petition ? PETITION_MORNING : morningOrder(day.morning.form, dogmatik);
  const n = order.steps.filter((s) => day.morning.steps[s.id]).length;
  return n === 0 ? 'offen' : `${n} von ${order.steps.length} Schritten`;
}

function eveningStatus(day: Day, withCompline: boolean, name: string): string {
  if (!withCompline) return day.evening.vespersDone ? 'abgeschlossen' : 'offen';
  if (day.evening.complineDone) return day.evening.vespersDone ? 'abgeschlossen' : 'Nachtgebet gebetet';
  return day.evening.vespersDone ? `${name} gebetet` : 'offen';
}

function ReadingPanel({ date, isToday = true }: { date: string; isToday?: boolean }) {
  const store = useStore();
  useStoreVersion();
  const { reading } = store.readingFor(date);
  // Sunday: the plan rests, Gospel and Epistle stand in front.
  const sunday = planRestsOn(date);

  return (
    <Section id="today.reading" title={
      <>
        {sunday ? 'Evangelium und Epistel' : isToday ? 'Heute lesen' : 'Lesung'}
        {reading.done && <span className="title-state"> · gelesen</span>}
      </>
    }>
      <ReadingRefs date={date} />
    </Section>
  );
}

function ThreeThings({ day, date }: { day: Day; date: string }) {
  const any = THREE_KEYS.some((k) => day.morning.three[k]);
  // With the Abendbrunnen on and a resolution of the week: the focus has a personal and a family part.
  const family = weekIntent(useProfile().well, date);
  return (
    <Section id="today.three" title={family ? 'Fokus heute' : 'Die drei Dinge'}>
      {family && <h4 className="focus-head">Persönlich</h4>}
      <div className="panel three">
        {any ? (
          THREE_KEYS.map((k) => {
            const mark = day.evening.marks[k];
            return (
              <div key={k} className="three-row">
                <span className="three-key">{THREE_LABEL[k]}</span>
                <span>{day.morning.three[k] || <span className="muted">—</span>}</span>
                {mark && (
                  <span className={`mark ${mark}`} title={MARK_LABEL[mark]}>
                    {MARK_SYMBOL[mark]}
                    <span className="visually-hidden"> {MARK_LABEL[mark]}</span>
                  </span>
                )}
              </div>
            );
          })
        ) : (
          <p className="muted three-empty">
            Sie werden in der Stillen Zeit festgelegt, nach dem Wort.
          </p>
        )}
      </div>
      {family && (
        <>
          <h4 className="focus-head">Familie</h4>
          <div className="panel three">
            {family.resolution && (
              <div className="three-row focus-row">
                <span className="three-key">Mein Vorsatz</span>
                <span>{family.resolution}</span>
              </div>
            )}
            {family.wish && (
              <div className="three-row focus-row">
                <span className="three-key">Ihr Wunsch</span>
                <span>{family.wish}</span>
              </div>
            )}
          </div>
        </>
      )}
    </Section>
  );
}

/**
 * The thanks of the day, under the three things and apart from them: what was
 * written in the Nachtgebet or in the Wüstenzeit, the same three lines. Shown
 * only while a Wüstenzeit with the thanks runs on that day, and when there is
 * some; ended, the lines stay with the Nachtgebet and the Wüstenwanderung.
 */
function DayThanks({ day }: { day: Day }) {
  const thanks = day.evening.thanks.map((t) => t.trim()).filter(Boolean);
  if (!thanks.length) return null;
  return (
    <Section id="today.thanks" title="Dank">
      <div className="panel three">
        <ul className="henoch-list day-thanks">
          {thanks.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function TodayPage() {
  // A new day while the app stayed open: "Heute" follows it, so nothing is ticked for yesterday.
  const today = useToday();
  const { date, isToday } = useSelectedDate();
  const day = useDay(date);
  const profile = useProfile();
  const evening = profile.petition.evening ? 'Abendgebet' : 'Vesper';
  const s = scheduleFor(profile, date);
  const hallMode = hallModeIn(profile.winterArc, date);
  const church = churchDay(date);
  const hallRun = hallMode ? activeRun(profile.winterArc) : undefined;
  const sundayTo = isToday ? '/sonntag' : `/sonntag?s=${church.weekStart}`;
  // Sunday rest: the Sunday stands at the top, and the habits are left out.
  const resting = profile.sundayRest && !hallMode && weekdayOf(date) === 0;
  // A Wüstenzeit in Advent: on today's page, until the brother decides.
  const season = isToday && !resting ? todayOffer(profile, today) : undefined;
  const sunday = planRestsOn(date);
  const store = useStore();
  // Today's reading, also on a new day while the app stayed open; on Sunday Gospel and Epistle.
  useEffect(() => {
    if (isToday) store.ensureTodayReading();
  }, [store, isToday, date]);

  return (
    <>
      <h2 className="visually-hidden">{isToday ? 'Heute' : 'Tag'}</h2>
      <DayHeader date={date} />
      {resting && <SundayRest date={date} to={sundayTo} page={(p) => withDate(p, date, isToday)} />}
      {/* Sunday: Gospel and Epistle at the top (with the Sunday rest they stand in it). */}
      {sunday && !resting && <ReadingPanel date={date} />}
      <DayArc schedule={s} day={day} isToday={isToday} />
      <div className="tiles">
        <Link to={withDate('/andacht/morgen', date, isToday)} className={`tile${day.morning.done ? ' is-done' : ''}`}>
          {/* The free prayer has no minutes and is called Morgengebet; the order keeps its name. */}
          <span className="tile-time">
            {profile.petition.morning ? s.stillTime : `${s.stillTime} · ${day.morning.form === 'short' ? '20' : '45'} Min.`}
          </span>
          <span className="tile-name">{profile.petition.morning ? 'Morgengebet' : 'Stille Zeit'}</span>
          <span className="tile-state">
            {morningStatus(day, __DOGMATIK__ && profile.dogmatik.on && profile.dogmatik.stilleZeit, profile.petition.morning)}
          </span>
        </Link>
        <Link
          to={withDate('/andacht/abend', date, isToday)}
          className={`tile${day.evening.vespersDone && eveningClosed(day, profile.showCompline) ? ' is-done' : ''}`}
        >
          <span className="tile-time">
            {profile.showCompline ? `${s.vespers} · ${s.compline}` : s.vespers}
          </span>
          <span className="tile-name">{profile.showCompline ? `${evening} und Nachtgebet` : evening}</span>
          <span className="tile-state">{eveningStatus(day, profile.showCompline, evening)}</span>
        </Link>
      </div>

      {!resting && (
        <Link className="sunday-link" to={sundayTo}>
          <span className="sunday-link-rose" aria-hidden="true">
            <LutherRose size={30} />
          </span>
          <span className="sunday-link-text">
            <span className="sunday-link-label">Sonntag dieser Kirchenwoche</span>
            <span className="sunday-link-week">{church.week}</span>
          </span>
          <span className="sunday-link-go" aria-hidden="true">
            <Chevron dir="right" />
          </span>
        </Link>
      )}
      {season && <TodaySeason offer={season} />}

      {!sunday && <ReadingPanel date={date} isToday={isToday} />}
      <ThreeThings day={day} date={date} />
      {hallRun && isInRun(hallRun, date) && habitsOf(hallRun, profile).some(canWrite) && <DayThanks day={day} />}

      {!resting && (
        <Section
          id="today.habits"
          title="Gewohnheiten"
          aside={hallRun ? `${runName(hallRun)} · ${shortSpan(hallRun)}` : undefined}
        >
          <HabitsWeek key={today} date={date} />
          {hallMode && (
            <p className="small muted habits-mode-note">
              Überblick und Anleitung der Wüstenzeit stehen in der Arena.{' '}
              <Link to="/arena?bereich=wuestenwanderung">Zur Wüstenwanderung</Link>
            </p>
          )}
        </Section>
      )}

      <Section id="today.lookback" title="Die letzten vier Wochen" defaultOpen={false}>
        <Lookback date={date} />
      </Section>

    </>
  );
}
