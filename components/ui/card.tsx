import React from "react"

export function Card({ children, className = "", ...rest }: any) {
  return (
    <div className={`app-card ${className}`} {...rest}>
      {children}
    </div>
  )
}

export function CardHeader({ children, className = "", ...rest }: any) {
  return (
    <div className={`mb-2 ${className}`} {...rest}>
      {children}
    </div>
  )
}

export function CardTitle({ children, className = "", ...rest }: any) {
  return (
    <h3 className={`card-title ${className}`} {...rest}>
      {children}
    </h3>
  )
}

export function CardDescription({ children, className = "", ...rest }: any) {
  return (
    <p className={`card-desc ${className}`} {...rest}>
      {children}
    </p>
  )
}

export function CardContent({ children, className = "", ...rest }: any) {
  return (
    <div className={`pt-2 ${className}`} {...rest}>
      {children}
    </div>
  )
}
