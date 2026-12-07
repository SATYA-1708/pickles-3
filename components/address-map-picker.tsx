'use client'

import { useCallback, useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { Loader2, MapPin, Navigation } from 'lucide-react'
import { DEFAULT_MAP_CENTER, type DeliveryAddress, reverseGeocode } from '@/lib/address'

const MapInner = dynamic(() => import('./address-map-inner'), {
  ssr: false,
  loading: () => (
    <div className="flex h-48 items-center justify-center rounded-lg border border-gold/10 bg-[#0a0f1d]">
      <Loader2 className="size-5 animate-spin text-gold/50" />
    </div>
  ),
})

type Props = {
  value: DeliveryAddress
  onChange: (address: DeliveryAddress) => void
}

const inputClass =
  'w-full px-3 py-2 bg-[#0a0f1d] border border-gold/10 rounded-lg text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold/50'

export function AddressMapPicker({ value, onChange }: Props) {
  const [geocoding, setGeocoding] = useState(false)
  const [mapCenter, setMapCenter] = useState(DEFAULT_MAP_CENTER)

  const handleMapSelect = useCallback(
    async (lat: number, lng: number) => {
      setGeocoding(true)
      const result = await reverseGeocode(lat, lng)
      onChange({
        addressLine: result.addressLine || value.addressLine,
        city: result.city || value.city,
        state: result.state || value.state,
        pincode: result.pincode || value.pincode,
        latitude: lat,
        longitude: lng,
      })
      setGeocoding(false)
    },
    [onChange, value.addressLine, value.city, value.state, value.pincode],
  )

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.')
      return
    }
    setGeocoding(true)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords
        setMapCenter({ lat: latitude, lng: longitude })
        handleMapSelect(latitude, longitude)
      },
      () => {
        setGeocoding(false)
        alert('Unable to get your location. Please select on the map instead.')
      },
    )
  }

  useEffect(() => {
    if (value.latitude && value.longitude) {
      setMapCenter({ lat: value.latitude, lng: value.longitude })
    }
  }, [value.latitude, value.longitude])

  const updateField = (field: keyof DeliveryAddress, fieldValue: string) => {
    onChange({ ...value, [field]: fieldValue })
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-bold uppercase tracking-wider text-cream/70">
          Delivery Address
        </label>
        <button
          type="button"
          onClick={handleUseMyLocation}
          disabled={geocoding}
          className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-gold hover:text-[#cda62f] transition-colors cursor-pointer disabled:opacity-50"
        >
          {geocoding ? <Loader2 className="size-3 animate-spin" /> : <Navigation className="size-3" />}
          Use My Location
        </button>
      </div>

      <div className="relative">
        <MapInner
          center={mapCenter}
          marker={
            value.latitude && value.longitude
              ? { lat: value.latitude, lng: value.longitude }
              : null
          }
          onSelect={handleMapSelect}
        />
        {geocoding && (
          <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-navy/60 backdrop-blur-[1px]">
            <Loader2 className="size-5 animate-spin text-gold" />
          </div>
        )}
      </div>

      <p className="flex items-center gap-1 text-[10px] text-cream/40">
        <MapPin className="size-3 shrink-0" />
        Tap on the map to pin your delivery location
      </p>

      <input
        type="text"
        required
        value={value.addressLine}
        onChange={(e) => updateField('addressLine', e.target.value)}
        className={inputClass}
        placeholder="House no., street, landmark"
      />

      <div className="grid grid-cols-2 gap-2">
        <input
          type="text"
          required
          value={value.city}
          onChange={(e) => updateField('city', e.target.value)}
          className={inputClass}
          placeholder="City"
        />
        <input
          type="text"
          required
          value={value.state}
          onChange={(e) => updateField('state', e.target.value)}
          className={inputClass}
          placeholder="State"
        />
      </div>

      <input
        type="text"
        required
        pattern="[0-9]{6}"
        title="Enter a valid 6-digit pincode"
        value={value.pincode}
        onChange={(e) => updateField('pincode', e.target.value)}
        className={inputClass}
        placeholder="Pincode (e.g. 500001)"
      />
    </div>
  )
}
