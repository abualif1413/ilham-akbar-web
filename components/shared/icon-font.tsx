"use client";

import { useEffect } from "react";

const FONT_URL =
  "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&icon_names=arrow_back,arrow_forward,image,play_arrow,schedule&display=block";

export default function IconFont() {
  useEffect(() => {
    if (document.querySelector(`link[href="${FONT_URL}"][rel="stylesheet"]`))
      return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = FONT_URL;
    document.head.appendChild(link);
  }, []);

  return null;
}
