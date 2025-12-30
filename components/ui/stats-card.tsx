import React from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./card"

export function StatsCard({ title, value, subtitle, change, changeType = "neutral", icon: Icon }: any) {
  return (
    <Card className="">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs muted">{title}</div>
            <div className="text-2xl font-bold mt-1" style={{background: 'linear-gradient(90deg,#10b981,#0ea5e9)', WebkitBackgroundClip: 'text', color: 'transparent'}}>{value}</div>
            {subtitle && <div className="text-sm muted">{subtitle}</div>}
          </div>
          {Icon && <div className="h-10 w-10 rounded-md bg-gradient-to-r from-cyan-500 to-emerald-400 flex items-center justify-center shadow-sm"><Icon className="h-5 w-5 text-white" /></div>}
        </div>
      </CardHeader>
      <CardContent>
        {change && <div className="text-xs muted mt-2"><span className={`px-2 py-1 rounded-full text-xs ${changeType==='positive' ? 'bg-green-800 text-green-200' : changeType==='negative' ? 'bg-red-800 text-red-200' : 'bg-slate-800 text-slate-200'}`}>{change}</span></div>}
      </CardContent>
    </Card>
  )
}
