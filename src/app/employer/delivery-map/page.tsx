import React from 'react'
import DeliveryMap from '../../../../components/ui/delivery-map'

export const metadata = {
  title: 'Delivery partners live map',
}

export default function Page() {
  return (
    <div>
      <h1 className="text-xl font-semibold mb-4">Live Delivery Partners (Pan India)</h1>
      <div className="rounded-lg border bg-white p-4">
        <DeliveryMap enterpriseId={'emp_001'} />
      </div>
    </div>
  )
}
