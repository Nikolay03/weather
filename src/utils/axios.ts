import axios from 'axios'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import { enqueueSnackbar } from 'notistack'

export const api = axios.create({
  baseURL: 'https://api.openweathermap.org/data/2.5',
  params: {
    appid: '7a9e409476b2fecf871e38e88d9b3f21',
    units: 'metric',
    lang: 'en',
  },
})

NProgress.configure({ showSpinner: false, trickleSpeed: 200 })

let pending = 0
const start = () => {
  if (pending === 0) NProgress.start()
  pending++
}
const done = () => {
  pending = Math.max(0, pending - 1)
  if (pending === 0) NProgress.done()
}

api.interceptors.request.use(
  (config) => {
    start()
    return config
  },
  (error) => {
    done()
    enqueueSnackbar('Request error', { variant: 'error' })
    return Promise.reject(error)
  }
)

api.interceptors.response.use(
  (response) => {
    done()
    return response
  },
  (error) => {
    done()
    const msg =
      error.response?.data?.message || error.message || 'Unexpected error'
    enqueueSnackbar(msg, { variant: 'error' })
    return Promise.reject(error)
  }
)
