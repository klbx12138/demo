import axios from 'axios'
import type {
  InternalAxiosRequestConfig,
  AxiosResponse,
  AxiosError
} from 'axios'

const request = axios.create({
  baseURL: '/api',
  timeout: 5000
})

// 请求拦截器
request.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 现在 config.headers 一定有值，可随意 set/get
    // config.headers.set('X-Token', 'xxx')
    return config
  }
)

// 响应拦截器
request.interceptors.response.use(
  (res: AxiosResponse) => res.data,
  (err: AxiosError) => Promise.reject(err)   // 用 AxiosError 而不是 string
)

export default request
