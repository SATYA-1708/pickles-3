export type DeliveryAddress = {
  addressLine: string
  city: string
  state: string
  pincode: string
  latitude: number | null
  longitude: number | null
}

export const DEFAULT_MAP_CENTER = { lat: 17.385, lng: 78.4867 } // Hyderabad

export async function reverseGeocode(lat: number, lng: number): Promise<Partial<DeliveryAddress>> {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&addressdetails=1`,
      { headers: { 'Accept-Language': 'en' } },
    )
    if (!res.ok) return {}
    const data = await res.json()
    const addr = data.address ?? {}

    const road = [addr.house_number, addr.road, addr.suburb, addr.neighbourhood]
      .filter(Boolean)
      .join(', ')

    return {
      addressLine: road || data.display_name?.split(',').slice(0, 2).join(', ') || '',
      city: addr.city || addr.town || addr.village || addr.county || '',
      state: addr.state || '',
      pincode: addr.postcode || '',
      latitude: lat,
      longitude: lng,
    }
  } catch {
    return { latitude: lat, longitude: lng }
  }
}
