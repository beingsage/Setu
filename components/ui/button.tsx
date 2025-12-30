"use client"

import React from "react"

export function Button({ children, className = "", variant = "primary", ...rest }: any) {
  if (className && className.includes("btn")) {
    return (
      <button {...rest} className={className}>
        {children}
      </button>
    )
  }

  const variantMap: Record<string, string> = {
    primary: "btn btn-primary",
    outline: "btn btn-outline",
    ghost: "btn bg-transparent text-slate-200",
  }

  const classes = `${variantMap[variant] ?? variantMap.primary} ${className}`.trim()

  return (
    <button {...rest} className={classes}>
      {children}
    </button>
  )
}
