"use client";

import * as React from "react";
import { ThemeProvider as ProvedorTemaBase } from "next-themes";

export function ProvedorTema({
  children,
  ...props
}: React.ComponentProps<typeof ProvedorTemaBase>) {
  return <ProvedorTemaBase {...props}>{children}</ProvedorTemaBase>;
}
