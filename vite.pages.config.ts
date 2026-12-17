import { mergeConfig } from 'vite'
import localConfig from './vite.config'

// The standalone Windows build keeps its relative URLs. Pages lives under the repo name.
export default mergeConfig(localConfig, {
  base: '/Minty_Khajoor/',
})
