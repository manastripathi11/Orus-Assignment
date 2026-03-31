import { useEffect, useState } from 'react';
import CompanyCard from './CompanyCard';

const SWAP_INTERVAL_MS = 2000;
const VISIBLE_COMPANY_COUNT = 8;

function getInitialCompanyState(companies) {
  return {
    visibleCompanies: companies.slice(0, VISIBLE_COMPANY_COUNT),
    remainingCompanies: companies.slice(VISIBLE_COMPANY_COUNT),
  };
}

function CompanyGrid({ companies }) {
  const [{ visibleCompanies, remainingCompanies }, setCompanyState] = useState(() =>
    getInitialCompanyState(companies),
  );

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCompanyState((currentState) => {
        const { visibleCompanies: currentVisible, remainingCompanies: currentRemaining } = currentState;

        if (currentRemaining.length === 0) {
          return currentState;
        }

        const visibleIndex = Math.floor(Math.random() * currentVisible.length);
        const remainingIndex = Math.floor(Math.random() * currentRemaining.length);

        const outgoingCompany = currentVisible[visibleIndex];
        const incomingCompany = currentRemaining[remainingIndex];

        const nextVisible = [...currentVisible];
        nextVisible[visibleIndex] = incomingCompany;

        const nextRemaining = [...currentRemaining];
        nextRemaining.splice(remainingIndex, 1, outgoingCompany);

        return {
          visibleCompanies: nextVisible,
          remainingCompanies: nextRemaining,
        };
      });
    }, SWAP_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section className="bg-white px-5 py-14 transition-colors duration-300 dark:bg-black sm:py-16 lg:px-8">
      <div className="relative isolate mx-auto max-w-[96rem] transition-colors duration-300">
        <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-20 w-px bg-borderSoft dark:bg-white/10" />
        <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-20 w-px bg-borderSoft dark:bg-white/10" />

        <p className="mb-8 px-5 text-center text-xs font-medium uppercase tracking-[0.28em] text-[#7a6757] transition-colors duration-300 dark:text-[#d8c3a1] sm:text-sm lg:px-8">
          Trusted by fast growing startups
        </p>

        <div className="mx-px grid grid-cols-2 border-y border-borderSoft transition-colors duration-300 dark:border-white/10 lg:grid-cols-4">
          {visibleCompanies.map((company, index) => (
            <CompanyCard key={index} name={company} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default CompanyGrid;