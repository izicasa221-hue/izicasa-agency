"use client";

import {
  useEffect,
  useState,
} from "react";

import LoadingScreen from "./loading-screen";

export default function LoadingProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoading, setIsLoading] =
    useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2600);

    return () =>
      clearTimeout(timer);
  }, []);

  return (
    <>
      <LoadingScreen
        isLoading={isLoading}
      />

      {!isLoading && children}
    </>
  );
}