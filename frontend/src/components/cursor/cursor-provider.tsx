"use client";

import CustomCursor from "./custom-cursor";

export default function CursorProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <CustomCursor />

      {children}
    </>
  );
}