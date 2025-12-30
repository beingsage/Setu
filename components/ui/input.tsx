import React from "react"

export function Input({ className = "", ...props }: any) {
  const classes = `${className}`.trim()
  const combined = classes.includes('app-input') ? classes : `app-input ${classes}`.trim()
  return <input className={combined} {...props} />
}
