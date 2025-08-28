import bg_sun from '@/media/bg.png'
import Clouds from '@/media/clouds.png'
import rain from '@/media/rain.png'
import drizzle from '@/media/drizzle.png'
import thunderstorm from '@/media/thunderstorm.png'
import snow from '@/media/snow.png'
import mist from '@/media/mist.png'

export const iconMap: Record<string, string> = {
  Clear: 'wi-day-sunny',
  Clouds: 'wi-cloudy',
  Rain: 'wi-rain',
  Drizzle: 'wi-showers',
  Thunderstorm: 'wi-thunderstorm',
  Snow: 'wi-snow',
  Mist: 'wi-fog',
}

export const bgByCondition: Record<string, string> = {
  Clear: 'linear-gradient(#81D4FA, #2196F3)',
  Clouds: 'linear-gradient(#90A4AE, #546E7A)',
  Rain: 'linear-gradient(#4A6572, #232526)',
  Drizzle: 'linear-gradient(#5D6D7E, #2C3E50)',
  Thunderstorm: 'linear-gradient(#2C3E50, #000000)',
  Snow: 'linear-gradient(#ECEFF1, #90CAF9)',
  Mist: 'linear-gradient(#B0BEC5, #78909C)',
}

export const imgByCondition: Record<string, any> = {
  Clear: bg_sun,
  Clouds: Clouds,
  Rain: rain,
  Drizzle: drizzle,
  Thunderstorm: thunderstorm,
  Snow: snow,
  Mist: mist,
}
