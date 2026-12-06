import classNames from "classnames";
import { Fragment, Key, ReactNode } from "react";

interface ListViewProps<T> {
  items: T[];
  gap: "nogap" | "xs" | "sm" | "md" | "lg" | "xl";
  keyField: keyof T;
  hasSeparator?: boolean;
  renderElement: (item: T) => ReactNode;
}

export default function ListView<T>({
  items,
  gap,
  keyField,
  hasSeparator = true,
  renderElement,
}: ListViewProps<T>) {
  return (
    <div className={classNames("flex flex-col", `gap-space-${gap}`)}>
      {items.map((item, index) => (
        <Fragment key={item[keyField] as Key}>
          {renderElement(item)}
          {index < items.length - 1 && hasSeparator && (
            <div className="border-b border-outline-variant" />
          )}
        </Fragment>
      ))}
    </div>
  );
}
