import * as ACTION_TYPES from '@/const/actionTypes.js'
import * as API from '@/const/api.js'
import { api } from '@/utils/axios.ts'

export const loadWeatherAction = (params: any) => ({
  type: ACTION_TYPES.WEATHER,
  payload: api.get(API.WEATHER, { params: params }).then(({ data }) => {
    const cond = data.weather?.[0]?.main || 'Clear'
    return {
      city: data.name,
      country: data.sys?.country ?? '',
      tempC: Math.round(data.main?.temp ?? 0),
      humidity: data.main?.humidity ?? 0,
      windKmh: Math.round((data.wind?.speed ?? 0) * 3.6),
      clouds: data.clouds?.all ?? 0,
      rainMm: data.rain ? (Object.values(data.rain)[0] ?? 0) : 0,
      condition: cond,
      description: data.weather?.[0]?.description ?? '',
      ts: (data.dt ?? 0) * 1000,
    }
  }),
})
