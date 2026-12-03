import { UIDataTypes, UIMessagePart, UITools } from "ai";

export const partsToMessage = (parts: UIMessagePart<UIDataTypes, UITools>[]) =>
  parts
    ?.filter((part) => part.type === "text")
    .map((part) => part.text)
    .join("") || "";
