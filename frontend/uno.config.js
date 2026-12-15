import { defineConfig } from 'unocss'
import presetWind4 from '@unocss/preset-wind4'

export default defineConfig({
  presets: [presetWind4()],
  theme: {
    colors: {
      bg: '#0f172a',
      text: '#ffffff',
      primary: '#00ffbf',
      negative: '#c03030',
      debug: '#ff00ff',
    },
  },
})
