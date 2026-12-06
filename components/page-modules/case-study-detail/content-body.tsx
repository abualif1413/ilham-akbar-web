"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { DETAIL_CASE_STUDY_QUERY_RESULT } from "@/sanity/lib/sanity.types";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import FloatingSideNav from "./floating-side-nav";
import { urlFor } from "@/sanity/lib/image";
import { MDComponentPlugin } from "@/components/shared/plugins";
import { CONTENT_SECTION_ID } from "@/utils/constants";
import classNames from "classnames";
import Image from "next/image";

export default function ContentBody({
  mainContent,
}: Pick<NonNullable<DETAIL_CASE_STUDY_QUERY_RESULT>, "mainContent">) {
  const [visitedSection, setVisitedSection] = useState("");
  const readingProgressRef = useRef<HTMLDivElement | null>(null);
  const contentSectionsRef = useRef(new Map<string, HTMLElement>());

  const onWindowScroll = () => {
    // Reading progress
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress =
      docHeight > 0
        ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100))
        : 0;
    if (readingProgressRef && readingProgressRef.current) {
      readingProgressRef.current.style.width = `${Math.round(progress)}%`;
    }

    // Anchor link auto highlighting
    for (const [key, value] of contentSectionsRef.current) {
      const rect = value.getBoundingClientRect();
      if (rect.top <= 140) {
        setVisitedSection(key);
      }
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", onWindowScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onWindowScroll);
    };
  }, []);

  if (!mainContent) {
    return null;
  }

  return (
    <div className="w-full max-w-[1120px] mx-auto px-margin grid grid-cols-1 lg:grid-cols-12 gap-12 pb-20">
      {/* Reading progress */}
      <div
        className={classNames(
          "fixed top-[72px] left-0 h-[2px] bg-primary-container z-40 transition-all duration-150 w-0",
        )}
        id="reading-progress"
        ref={readingProgressRef}
      />
      <FloatingSideNav
        mainContent={mainContent}
        visitedSection={visitedSection}
      />
      <article className="content-visibility-auto lg:col-span-9 max-w-full flex flex-col gap-8">
        {mainContent.map((content) => {
          return (
            <Fragment key={content._key}>
              <section
                className="flex flex-col gap-5 scroll-mt-28"
                id={`${CONTENT_SECTION_ID}_${content._key}`}
                ref={(node) => {
                  if (node) {
                    contentSectionsRef.current.set(content._key, node);
                  } else {
                    contentSectionsRef.current.delete(content._key);
                  }
                }}
              >
                {content.mainContentItemTitle && (
                  <h2 className="font-headline-md text-headline-md text-on-surface">
                    {content.mainContentItemTitle}
                  </h2>
                )}
                {content.mainContentItemDetail && (
                  <ReactMarkdown
                    rehypePlugins={[rehypeRaw]}
                    remarkPlugins={[remarkGfm]}
                    components={MDComponentPlugin}
                  >
                    {content.mainContentItemDetail}
                  </ReactMarkdown>
                )}
              </section>
              {content.mainContentItemImage &&
                content.mainContentItemImage.asset && (
                  <figure className="my-4 flex flex-col gap-3">
                    <Image
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover rounded-xl shadow-sm"
                      alt={content.mainContentItemImage.alt ?? ""}
                      data-alt={content.mainContentItemImage.alt}
                      src={urlFor(content.mainContentItemImage.asset).url()}
                      loading="lazy"
                    />
                    {content.mainContentItemImage.caption && (
                      <figcaption className="font-label-md text-label-md text-on-surface-variant text-center">
                        {content.mainContentItemImage.caption}
                      </figcaption>
                    )}
                  </figure>
                )}
            </Fragment>
          );
        })}
      </article>
    </div>
  );
}
