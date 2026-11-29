import { WordSwitch } from '../../ui/WordSwitch';
import { useEffect } from 'react';
import { useSelectedDate } from '../../app/useSelectedDate';
import { useWide } from '../../app/useMedia';
import { useProfile, useStore, useStoreVersion } from '../../data/hooks';
import { getPlan, ownAmounts, portionLabel, sectionOf } from '../../domain/readingPlan';
import { Section } from '../../ui/Section';
import { SectionVerse } from '../../ui/SectionVerse';
import { Tick } from '../../ui/Tick';
import { Timer } from '../../ui/Timer';
import { readingTimer } from '../../ui/timerState';
import { MethodHelpBody, ReadingRefs } from '../liturgy/MorningReading';
import { RefLabel } from '../../ui/RefLabel';
import { PlanInfo, PlanSettings } from '../settings/PlanSettings';
import { planRestsOn } from '../../domain/sundayReading';

const AHEAD = 5;

/**
 * What comes after today's portion, for orientation. The plan runs by progress,
 * not by date (rule 6), so there are no dates and nothing to catch up.
 */
function NextPortions({ date }: { date: string }) {
  const store = useStore();
  const profile = useProfile();
  useStoreVersion();
  const plan = getPlan(profile.plan.planId);
  const { reading } = store.readingFor(date);
  return (
    <div className="next-portions">
      {plan.tracks.map((t) => {
        const today = reading.portions[t.def.id];
        const from = reading.done || today === undefined ? (profile.plan.positions[t.def.id] ?? 0) : today + 1;
        const next = t.portions.slice(from, from + AHEAD);
        return (
          <div key={t.def.id} className="next-track">
            <h4 className="next-track-title">{t.def.label}</h4>
            <ol className="next-list">
              {next.map((p, i) => (
                <li key={i}>
                  <RefLabel text={portionLabel(t, p)} />
                </li>
              ))}
            </ol>
          </div>
        );
      })}
    </div>
  );
}

export function BiblePage() {
  const { date, isToday } = useSelectedDate();
  const store = useStore();
  useStoreVersion();
  const { reading, assigned } = store.readingFor(date);
  const read = reading.done;
  const plan = getPlan(reading.planId);
  const section = sectionOf(plan, reading);
  // Reading by time: a timer of its own for today's reading, over all books read by time.
  const minutes = (ownAmounts(reading.planId) ?? []).reduce((s, a) => s + (a.unit === 'minutes' ? a.value : 0), 0);
  useEffect(() => {
    if (isToday) store.ensureTodayReading();
  }, [store, isToday]);
  // Beside the plan, the way of reading stands open, unless it was closed here.
  const wide = useWide();

  return (
    <div className="bible-page">
      <WordSwitch current="bible" />
      <SectionVerse id="plan" />
      {/* Marked as read here, or through the habit "Bibel lesen" on Today: the same tick. */}
      {/* On the iPad lying: the plan on the left, the way of reading on the right. */}
      <div className="bible-cols">
      <div className="bible-col">
      <Section
        id="bible.today"
        title={
          <>
            {planRestsOn(date) ? 'Evangelium und Epistel' : isToday ? 'Heute lesen' : 'Lesung'}
            {read && <span className="title-state"> · gelesen</span>}
          </>
        }
        className="block block-hero"
      >
        <ReadingRefs date={date} />
        {section && (
          <p className="small muted plan-section">
            {plan.def.name} · Abschnitt {section.section} von {section.sections}
          </p>
        )}
        <div className="bible-tick">
          <Tick checked={read} disabled={!isToday && !assigned} onToggle={() => store.setReadingDone(date, !read)}>
            Gelesen
          </Tick>
        </div>
        {isToday && minutes > 0 && (
          <Timer timer={readingTimer} totalMinutes={minutes} hint="Lesezeit" className="timer-inline" />
        )}
      </Section>
      <Section id="bible.next" title="Danach" className="block block-plain">
        <NextPortions date={date} />
      </Section>
      <Section
        id="bible.plan"
        title="Leseplan einstellen"
        defaultOpen={false}
        info={<PlanInfo />}
        className="block block-quiet"
      >
        <PlanSettings />
      </Section>
      </div>
      <div className="bible-col">
      <Section id="bible.method" title="So wird gelesen" defaultOpen={wide} className="block block-warm">
        <MethodHelpBody />
      </Section>
      </div>
      </div>
    </div>
  );
}
