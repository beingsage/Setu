import React from "react"

export function Table({ children, className = "", ...rest }: any) {
  const wrapper = className && className.includes('app-card') ? className : `app-card app-table ${className}`.trim()
  return (
    <div className={`${wrapper} overflow-auto`} {...rest}>
      <table className="min-w-full">{children}</table>
    </div>
  )
}

export function TableHeader({ children, className = "", ...rest }: any) {
  return <thead className={className} {...rest}>{children}</thead>
}

export function TableBody({ children, className = "", ...rest }: any) {
  return <tbody className={className} {...rest}>{children}</tbody>
}

export function TableRow({ children, className = "", ...rest }: any) {
  return <tr className={className} {...rest}>{children}</tr>
}

export function TableHead({ children, className = "", ...rest }: any) {
  return <th className={`text-left px-4 py-2 ${className}`} {...rest}>{children}</th>
}

export function TableCell({ children, className = "", ...rest }: any) {
  return <td className={`px-4 py-2 ${className}`} {...rest}>{children}</td>
}
