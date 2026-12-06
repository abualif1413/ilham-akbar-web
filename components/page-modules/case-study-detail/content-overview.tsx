import { Fragment } from "react";
import { DETAIL_CASE_STUDY_QUERY_RESULT } from "@/sanity/lib/sanity.types";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import { MDComponentPlugin } from "@/components/shared/plugins";

export default function ContentOverview({
  overview,
}: Pick<NonNullable<DETAIL_CASE_STUDY_QUERY_RESULT>, "overview">) {
  if (!overview) {
    return null;
  }

  return (
    <section className="content-visibility-auto w-full mx-auto px-margin mb-16 max-w-[1120px]">
      <div className="bg-surface-container-low rounded-xl p-8 shadow-sm flex flex-col gap-6">
        {overview.map((ovw, index) => {
          return (
            <Fragment key={ovw._key}>
              <div className="flex flex-col gap-1">
                <span className="font-label-md text-label-md text-primary uppercase tracking-wider">
                  {ovw.overviewItemTitle}
                </span>
                <ReactMarkdown
                  rehypePlugins={[rehypeRaw]}
                  remarkPlugins={[remarkGfm]}
                  components={MDComponentPlugin}
                >
                  {ovw.overviewItemContent}
                </ReactMarkdown>
              </div>

              {index < overview.length - 1 && (
                <div className="h-px w-full bg-surface-container-highest"></div>
              )}
            </Fragment>
          );
        })}
      </div>
    </section>
  );
}
