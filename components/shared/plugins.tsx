import { Components } from "react-markdown";

export const MDComponentPlugin: Components = {
  p: ({ node, ...props }) => (
    <p
      className="font-body-md text-body-md text-on-surface-variant mb-space-md"
      {...props}
    />
  ),

  h3: ({ node, ...props }) => (
    <h2
      className="font-headline-sm text-headline-sm text-on-surface"
      {...props}
    />
  ),

  ul: ({ node, ...props }) => (
    <ul
      className="flex flex-col gap-3 pl-5 list-disc font-body-md text-body-md text-on-surface-variant mb-space-md"
      {...props}
    />
  ),

  ol: ({ node, ...props }) => (
    <ol
      className="flex flex-col gap-3 pl-5 list-decimal font-body-md text-body-md text-on-surface-variant mb-space-md"
      {...props}
    />
  ),

  table: ({ node, ...props }) => (
    <div className="w-full overflow-x-auto rounded-xl border border-outline-variant bg-surface-container-lowest shadow-sm">
      <table className="w-full text-left border-collapse" {...props} />
    </div>
  ),

  thead: ({ node, ...props }) => (
    <thead
      className="bg-surface-container-low border-b border-outline-variant"
      {...props}
    />
  ),

  tr: ({ node, ...props }) => (
    <tr
      className="hover:bg-surface-container-low/40 transition-colors"
      {...props}
    />
  ),

  th: ({ node, ...props }) => (
    <th
      className="py-2.5 px-6 font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant"
      {...props}
    />
  ),

  td: ({ node, ...props }) => (
    <td className="py-2.5 px-6 text-on-surface" {...props} />
  ),

  blockquote: ({ node, ...props }) => (
    <blockquote
      className="border-l-2 border-primary/80 pl-5 py-1.5 my-8 text-left"
      {...props}
    />
  ),
};
