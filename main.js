import App from './App'

// #ifndef VUE3
import Vue from 'vue'
import './uni.promisify.adaptor'
import uView from '@/node_modules/uview-ui'
import uniUi from '@dcloudio/uni-ui'
import * as qiniu from 'qiniu-js'
Vue.use(lLiquid)
Vue.use(uView)
Vue.use(uniUi)
Vue.config.productionTip = false
App.mpType = 'app'
import lLiquid from '@/uni_modules/lime-liquid/components/l-liquid/l-liquid'
const app = new Vue({
  ...App
})

Vue.component('l-liquid', lLiquid)
app.$mount()
// #endif



// #ifdef VUE3
import { createSSRApp } from 'vue'
export function createApp() {
  const app = createSSRApp(App)
  return {
    app
  }
}
// #endif
