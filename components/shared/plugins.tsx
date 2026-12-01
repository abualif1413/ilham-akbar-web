import { Components } from "react-markdown";
import { Highlight, themes } from "prism-react-renderer";
import { isValidElement, ReactElement, ReactNode } from "react";

interface CodeProps {
  className?: string;
  children?: ReactNode;
}

export const MDComponentPlugin: Components = {
  a: ({ node, ...props }) => (
    <a
      className="font-label-md hover:text-primary transition-colors py-1 underline"
      {...props}
    />
  ),
  p: ({ node, ...props }) => (
    <p
      className="font-body-md text-body-md text-on-surface-variant mb-space-md"
      {...props}
    />
  ),

  h3: ({ node, ...props }) => (
    <h3
      className="font-headline-sm text-headline-sm text-on-surface"
      {...props}
    />
  ),

  h4: ({ node, ...props }) => (
    <h4 className="font-bold text-on-surface" {...props} />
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

  pre: ({ node, children }) => {
    if (isValidElement<CodeProps>(children)) {
      const codeElement = children as ReactElement<CodeProps>;
      const className = codeElement.props.className ?? "";
      const match = /language-([\w-]+)/.exec(className);
      const language = match ? match[1] : "text";
      const rawCode = String(codeElement.props.children ?? "").replace(
        /\n$/,
        "",
      );

      return (
        <Highlight
          code={rawCode}
          language={language}
          theme={themes.jettwaveDark}
        >
          {({
            className: highlightClass,
            style,
            tokens,
            getLineProps,
            getTokenProps,
          }) => (
            <pre
              className={`${highlightClass} m-0 overflow-x-auto p-3 mb-space-lg text-sm`}
              style={style}
            >
              {tokens.map((line, i) => (
                <div key={i} {...getLineProps({ line })}>
                  {line.map((token, key) => (
                    <span key={key} {...getTokenProps({ token })} />
                  ))}
                </div>
              ))}
            </pre>
          )}
        </Highlight>
      );
    }
    return <pre>{children}</pre>;
  },
};
