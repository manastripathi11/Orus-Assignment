function Hero() {
  return (
    <section className="px-4 transition-colors duration-300 sm:px-5 lg:px-8">
      <div className="mx-auto max-w-[96rem] border-x border-borderSoft transition-colors duration-300 dark:border-white/10">
        <div className="flex items-center justify-center py-14 sm:py-24 lg:min-h-[560px] lg:py-28">
          <div className="max-w-[22rem] px-4 text-center sm:max-w-4xl sm:px-5 lg:px-8">
            <p className="mb-5 text-[0.95rem] font-medium tracking-[-0.01em] text-softRed sm:mb-6 sm:text-base sm:uppercase sm:tracking-[0.18em]">
              For fast moving engineering teams.
            </p>

            <h1 className="text-[3rem] font-medium leading-[0.96] tracking-[-0.07em] text-black transition-colors duration-300 dark:text-white sm:text-[3.8rem] lg:text-[4.8rem]">
              <span className="block sm:hidden">Manage and simulate</span>
              <span className="block sm:hidden">
                agentic <span className="text-softRed">workflows</span>
              </span>
              <span className="hidden sm:inline">
                Manage and simulate
                <br />
                agentic <span className="text-softRed">workflows</span>
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-[19rem] text-[1.1rem] leading-[1.42] text-[#7b7b7b] transition-colors duration-300 dark:text-slate-300 sm:max-w-3xl sm:text-[1.45rem] sm:leading-[1.45]">
              <span className="sm:hidden">
                <span className="block">We empower developers and technical teams to</span>
                <span className="block">create, simulate, and manage AI-driven</span>
                <span className="block">workflows visually</span>
              </span>
              <span className="hidden sm:inline">
                We empower developers and technical teams to create, simulate, and manage AI-driven
                workflows visually
              </span>
            </p>

            <div className="mt-8 flex items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                className="min-w-[8.5rem] rounded-[1rem] bg-[#1f1f1f] px-5 py-3 text-[1.05rem] font-medium text-white transition-colors hover:bg-black sm:px-7 sm:text-lg dark:bg-white dark:text-[#111111] dark:hover:bg-[#f1f1f1]"
              >
                Start Building
              </button>
              <button
                type="button"
                className="min-w-[8.5rem] rounded-[1rem] border border-borderSoft bg-white px-5 py-3 text-[1.05rem] font-medium text-black transition-colors hover:bg-[#fafafa] sm:px-7 sm:text-lg dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
              >
                View Pricing
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;