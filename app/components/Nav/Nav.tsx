import Link from 'next/link';
import { buttonStyles } from '@/lib/utils/buttonStyles';
import { cn } from '@/lib/utils/cn';

function Nav() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link href="/#top" className={styles.nameLink}>
          <span className="sm:hidden">K. Mavrikas</span>
          <span className="hidden sm:inline">Konstantinos Mavrikas</span>
        </Link>
        <div className={styles.actions}>
          <a
            href="/Konstantinos_Mavrikas_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={buttonStyles.secondary}>
            <span className="sm:hidden">CV</span>
            <span className="hidden sm:inline">Download CV</span>
          </a>
          <Link href="/#contact" className={buttonStyles.primary}>
            Get in touch
          </Link>
        </div>
      </nav>
    </header>
  );
}

const styles = {
  header: cn('sticky top-0 z-50 flex justify-center px-4 pt-4'),
  nav: cn(
    'border-line bg-paper/80 inline-flex items-center gap-3 sm:gap-6',
    'rounded-full border py-2.5 pr-2.5 pl-5 shadow-sm backdrop-blur-md sm:pr-5',
  ),
  nameLink: cn('font-display text-ink text-sm font-medium tracking-tight whitespace-nowrap'),
  actions: cn('flex items-center gap-2'),
};

export default Nav;
