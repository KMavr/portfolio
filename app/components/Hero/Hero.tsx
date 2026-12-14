import { HERO_STATUS, YEARS_EXPERIENCE } from '@/app/config/site';
import { cn } from '@/lib/utils/cn';

function Hero() {
  return (
    <section id="top" className={styles.section}>
      {HERO_STATUS && (
        <p className={styles.status}>
          <span className={styles.dotWrap} aria-hidden="true">
            <span className={styles.dotPing} />
            <span className={styles.dot} />
          </span>
          <span className={styles.fullText}>{HERO_STATUS.full}</span>
          <span className={styles.shortText} aria-hidden="true">
            {HERO_STATUS.short}
          </span>
        </p>
      )}
      <h1 className={styles.headline}>
        Frontend engineering for <span className={styles.accent}>production</span> systems.
      </h1>
      <p className={styles.subline}>
        Senior Frontend Engineer with {YEARS_EXPERIENCE} years of experience building React and
        React Native products, owning them end to end. Based in Thessaloniki, working remotely
        across Europe.
      </p>
    </section>
  );
}

const styles = {
  section: cn('mx-auto w-full max-w-5xl px-6 pt-28 pb-16 sm:pt-36 sm:pb-20'),
  status: cn(
    'border-line text-muted inline-flex items-center gap-2 rounded-full border',
    'px-3 py-1 font-mono text-xs',
  ),
  dotWrap: cn('relative flex size-1.5'),
  dotPing: cn(
    'bg-accent absolute inset-0 animate-ping rounded-full opacity-60 motion-reduce:hidden',
  ),
  dot: cn('bg-accent relative size-1.5 rounded-full'),
  fullText: cn('sr-only sm:not-sr-only'),
  shortText: cn('sm:hidden'),
  headline: cn('text-ink text-display mt-6 max-w-5xl font-semibold'),
  accent: cn('text-accent'),
  subline: cn('text-muted mt-5 max-w-3xl text-lg text-balance'),
};

export default Hero;
