const API_BASE_URL = 'http://localhost:3001'
const AUTH_TOKEN = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIzMTQiLCJqdGkiOiI1MTA5MzgzOTNhMWFiN2M0MDhmZWUyY2ZmZjc5YjU5ZDk5NjhiMDE2MWUyYzU5Y2JjZjNiZDRjOTlmMGY1MTQ3NWQ4NWUyZmFhMzM0YTQ1NiIsImlhdCI6MTc2MzMzMTkxMiwibmJmIjoxNzYzMzMxOTEyLCJleHAiOjE3OTQ4Njc5MTIsInN1YiI6IjE5MjQ1NjkiLCJzY29wZXMiOlsiKiJdfQ.R3x7WcEJusTdsZFDFFXskxBKjTwO64Ng3u_e_c-RIeBvMivKCbDaZjIGojIby65EPPNq3Z_fER39GcYF0ik2r_T-YGtG0NuI9DGQPAV58322E7yC1Il2Rwqf4RMfxcL8fFC4qp2KAMkmoyiRRErZheBkAGYoacAyz_Ov5eUf94JZgzQaxxrqum5lPf5ohR56je4ww8tnmRpq4ln6ovl0h3v9ZUB5xMVEGki7ZJ4oC4viEitrSdB1JIVA96UPYXCpQWU_HY4Ae0WnQoQ67mDQiTARPBtFEs_sr1LxkU8RQu5FU2i6kez7XWWfhnV_LkafoH1bZS4uyB4C-7I3ryPskASdtlNDJkP7e2s5JEGNkHItMUweVp1nRiBZoNYTyDXTQIigozBYwSjlTDHr5GpEqi8s_H_WJQDuFi8lCJvrVixi65xpwTQlff83yJblfEqSmw0ydViIHxKo8uxT_vXKjmZdgXVFzTBMqe7uONO_D3_nClig8seuX6U-tOAQ2YOz7QGUy9VCf0smFLEAKmYDNmzv0EiavayVcu_n0OB_XAaQUY8Qy5b6AAnzBm8YgB5P3IVmUGeXlTZlAiVAcc7qRKUH8a-vc0myBriUuXofRoV_IOtGYGOjvfQiAD43fM94urFH0SRUBcRDHboSZdXkPJ3yEs9cN0eObRCxipr8-Do'

export async function searchAutocomplete(query) {
  if (!query || !query.trim()) {
    return []
  }

  const url = `${API_BASE_URL}/v2/queries/suggestions?q=${encodeURIComponent(query)}`
  
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'accept-language': 'pt',
        'Authorization': `Bearer ${AUTH_TOKEN}`,
      },
    })

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`)
    }

    const data = await response.json()
    return data.data?.hits || []
  } catch (error) {
    console.error('Search error:', error)
    throw error
  }
}

