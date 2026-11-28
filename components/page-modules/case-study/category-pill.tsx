export default function CategoryPill() {
  return (
    <section className="flex flex-col gap-space-lg">
      {/* <!-- Category Filter Pills with interactive JS --> */}
      <div
        className="flex flex-wrap items-center gap-space-sm pt-space-xs"
        id="category-filter-group"
      >
        <button
          className="category-btn px-space-md py-space-xs rounded-lg font-label-md text-label-md bg-on-surface text-surface transition-all"
          data-filter="all"
          type="button"
        >
          {" "}
          All (4){" "}
        </button>
        <button
          className="category-btn px-space-md py-space-xs rounded-lg font-label-md text-label-md bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-all"
          data-filter="frontend"
          type="button"
        >
          {" "}
          Frontend Architecture (2){" "}
        </button>
        <button
          className="category-btn px-space-md py-space-xs rounded-lg font-label-md text-label-md bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-all"
          data-filter="distributed"
          type="button"
        >
          {" "}
          Distributed Systems (1){" "}
        </button>
        <button
          className="category-btn px-space-md py-space-xs rounded-lg font-label-md text-label-md bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-all"
          data-filter="performance"
          type="button"
        >
          {" "}
          Performance &amp; Core Web Vitals (1){" "}
        </button>
      </div>
    </section>
  );
}
