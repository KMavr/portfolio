import ExperienceItem from '@/app/components/Experience/components/ExperienceItem/ExperienceItem';
import { EXPERIENCE } from '@/app/config/experience';
import { buttonStyles } from '@/lib/utils/buttonStyles';
import { cn } from '@/lib/utils/cn';

function Experience() {
  return (
    <section id="experience" className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.heading}>Experience</h2>
        <a
          href="/Konstantinos_Mavrikas_CV.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={buttonStyles.primary}>
          Download CV
        </a>
      </div>
      <ul className={styles.list}>
        {EXPERIENCE.map((role) => (
          <ExperienceItem
            key={`${role.company}-${role.dates}`}
            title={role.title}
            company={role.company}
            companyHref={role.companyHref}
            dates={role.dates}
            location={role.location}
            summary={role.summary}
          />
        ))}
      </ul>
    </section>
  );
}

const styles = {
  section: cn('mx-auto w-full max-w-5xl px-6 py-16 sm:py-24'),
  header: cn('flex items-center justify-between gap-4'),
  heading: cn('text-ink text-2xl font-semibold sm:text-3xl'),
  list: cn('divide-line mt-10 divide-y'),
};

export default Experience;
