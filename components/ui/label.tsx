import React from "react"

export function Label({ children, className = "", ...rest }: any) {
  return (
    <label className={`block text-sm ${className}`} {...rest}>
      {children}
    </label>
  )
}
