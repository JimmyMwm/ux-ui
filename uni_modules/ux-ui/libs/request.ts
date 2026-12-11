/**
 * 请求封装：axios 风格的调用方式，底层走 uni.request / uni.uploadFile / uni.downloadFile。
 * uni-app x 的 App / H5 / 小程序都没有 XMLHttpRequest，因此不直接依赖 axios。
 *
 * 处理链路：请求拦截器 → 发送 → 响应拦截器 → HTTP 状态码 → 业务码 → 返回 data
 * 所有失败都会走响应错误拦截器，并统一 reject 为 HttpError（type 区分失败来源）。
 */

export type RequestMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD'

/** 失败来源：网络、超时、HTTP 状态码、业务码 */
export type RequestErrorType = 'network' | 'timeout' | 'http' | 'business'

export interface HttpRequestConfig {
  url: string
  method?: RequestMethod
  /** 请求体；GET / HEAD 时由 uni.request 自动转成 query */
  data?: any
  /** 查询参数，自动 encode 后拼到 URL */
  params?: Record<string, any>
  header?: Record<string, string>
  timeout?: number
  baseURL?: string
  /** 是否显示全局 loading */
  loading?: boolean
  loadingText?: string
  /** true 时返回完整响应（statusCode / header / data），不解析业务码 */
  raw?: boolean
  /** 业务成功码，可传单值或数组；不传时用实例配置，默认 [0, 200] */
  successCode?: number | number[]
  /** 业务码字段名，默认 code */
  codeKey?: string
  /** 业务提示字段名，默认 message，找不到会回退 msg */
  messageKey?: string
  /** 业务数据字段名，默认 data */
  dataKey?: string
  /** 失败时是否 toast 提示，默认取实例配置 */
  showError?: boolean
}

export interface HttpResponse<T = any> {
  data: T
  statusCode: number
  header: Record<string, string>
  config: HttpRequestConfig
}

export interface HttpError {
  /** 失败来源 */
  type: RequestErrorType
  /** 可直接展示给用户的文案 */
  message: string
  /** HTTP 状态码，网络层失败为 0 */
  statusCode: number
  /** 业务码，非业务失败为 -1 */
  bizCode: number
  /** 原始响应体或错误对象 */
  data: any
  config: HttpRequestConfig | null
}

export interface RequestOptions {
  baseURL?: string
  timeout?: number
  header?: Record<string, string>
  successCode?: number | number[]
  codeKey?: string
  messageKey?: string
  dataKey?: string
  /** 全局失败提示，默认 false；单个请求可用 config.showError 覆盖 */
  showError?: boolean
  /** 全局错误回调，例如上报日志；仍会继续 reject */
  onError?: (error: HttpError) => void
}

export type RequestInterceptor = (config: HttpRequestConfig) => HttpRequestConfig | Promise<HttpRequestConfig>
export type ResponseInterceptor = (response: HttpResponse) => HttpResponse | Promise<HttpResponse>
export type ResponseErrorInterceptor = (error: HttpError) => HttpError | Promise<HttpError>

function joinURL(baseURL: string, url: string): string {
  if (url.indexOf('http://') === 0 || url.indexOf('https://') === 0) return url
  let base = baseURL
  while (base.length > 0 && base.charAt(base.length - 1) === '/') base = base.slice(0, -1)
  if (base === '') return url
  let path = url
  while (path.length > 0 && path.charAt(0) === '/') path = path.slice(1)
  return base + '/' + path
}

function appendParams(url: string, params?: Record<string, any>): string {
  if (params == null) return url
  const keys = Object.keys(params)
  if (keys.length === 0) return url
  const parts: string[] = []
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i]
    const value = params[key]
    if (value == null) continue
    parts.push(encodeURIComponent(key) + '=' + encodeURIComponent(String(value)))
  }
  if (parts.length === 0) return url
  const sep = url.indexOf('?') >= 0 ? '&' : '?'
  return url + sep + parts.join('&')
}

function statusMessage(statusCode: number): string {
  if (statusCode === 400) return '请求参数有误'
  if (statusCode === 401) return '登录已过期，请重新登录'
  if (statusCode === 403) return '没有访问权限'
  if (statusCode === 404) return '请求地址不存在'
  if (statusCode === 429) return '操作太频繁，请稍后再试'
  if (statusCode >= 500) return '服务器开小差了，请稍后重试'
  return '请求失败（' + statusCode + '）'
}

function errorTypeOf(e: any): RequestErrorType {
  const msg = e != null && e.errMsg != null ? String(e.errMsg) : ''
  if (msg.indexOf('timeout') >= 0) return 'timeout'
  return 'network'
}

function toHttpError(e: any, config: HttpRequestConfig | null): HttpError {
  const statusCode = e != null && e.statusCode != null ? Number(e.statusCode) : 0
  const hasBiz = e != null && e.type != null && String(e.type) === 'business'
  const type = hasBiz ? 'business' : errorTypeOf(e)
  let message = statusMessage(statusCode)
  if (hasBiz) {
    message = e.message != null && String(e.message) !== '' ? String(e.message) : '业务处理失败'
  } else if (type === 'timeout') {
    message = '请求超时，请稍后重试'
  } else if (type === 'network') {
    message = '网络连接失败，请检查网络'
  }
  return {
    type: type,
    message: message,
    statusCode: statusCode,
    bizCode: hasBiz && e.bizCode != null ? Number(e.bizCode) : -1,
    data: e != null && e.data != null ? e.data : (e != null && e.errMsg != null ? e.errMsg : null),
    config: config
  }
}

function parseBody(raw: any): any {
  if (typeof raw === 'string') {
    try {
      return JSON.parse(raw)
    } catch (e) {
      return raw
    }
  }
  return raw
}

function normalizeCodes(value?: number | number[]): number[] {
  if (value == null) return [0, 200]
  if (Array.isArray(value)) return value as number[]
  return [Number(value)]
}

/** 创建一个请求实例：可单独配置 baseURL / timeout / 默认 header / 业务成功码。 */
export function createRequest(options?: RequestOptions) {
  const requestInterceptors: RequestInterceptor[] = []
  const responseInterceptors: ResponseInterceptor[] = []
  const responseErrorInterceptors: ResponseErrorInterceptor[] = []

  const baseURL = options != null && options.baseURL != null ? options.baseURL : ''
  const defaultTimeout = options != null && options.timeout != null ? options.timeout : 15000
  const defaultHeader: Record<string, string> = options != null && options.header != null ? options.header : {}
  const successCodes = normalizeCodes(options != null ? options.successCode : undefined)
  const defaultCodeKey = options != null && options.codeKey != null ? options.codeKey : 'code'
  const defaultMessageKey = options != null && options.messageKey != null ? options.messageKey : 'message'
  const defaultDataKey = options != null && options.dataKey != null ? options.dataKey : 'data'
  const defaultShowError = options != null && options.showError === true
  const onError = options != null && options.onError != null ? options.onError : null

  function mergeHeader(config: HttpRequestConfig): Record<string, string> {
    const header: Record<string, string> = {}
    const baseKeys = Object.keys(defaultHeader)
    for (let i = 0; i < baseKeys.length; i++) header[baseKeys[i]] = defaultHeader[baseKeys[i]]
    const extra = config.header
    if (extra != null) {
      const keys = Object.keys(extra)
      for (let i = 0; i < keys.length; i++) header[keys[i]] = extra[keys[i]]
    }
    return header
  }

  /** 业务层：校验成功码并取出 data 字段。没有 code 字段时直接返回整个响应体。 */
  function unwrap(config: HttpRequestConfig, response: HttpResponse): any {
    const body = response.data
    if (body == null || typeof body !== 'object') return body

    const codeKey = config.codeKey != null ? config.codeKey : defaultCodeKey
    if (body[codeKey] === undefined || body[codeKey] === null) return body

    const code = Number(body[codeKey])
    const codes = config.successCode != null ? normalizeCodes(config.successCode) : successCodes
    if (codes.indexOf(code) < 0) {
      throw {
        type: 'business',
        message: readMessage(config, body, code),
        statusCode: response.statusCode,
        bizCode: code,
        data: body,
        config: config
      } as HttpError
    }

    const dataKey = config.dataKey != null ? config.dataKey : defaultDataKey
    return body[dataKey] !== undefined ? body[dataKey] : body
  }

  function readMessage(config: HttpRequestConfig, body: any, code: number): string {
    const msgKey = config.messageKey != null ? config.messageKey : defaultMessageKey
    if (body[msgKey] != null && String(body[msgKey]) !== '') return String(body[msgKey])
    if (body['msg'] != null && String(body['msg']) !== '') return String(body['msg'])
    return '业务处理失败（' + code + '）'
  }

  async function finalizeError(raw: any, config: HttpRequestConfig): Promise<never> {
    let error = raw != null && raw.type != null && raw.message != null ? (raw as HttpError) : toHttpError(raw, config)
    for (let i = 0; i < responseErrorInterceptors.length; i++) {
      error = await responseErrorInterceptors[i](error)
    }
    if (onError != null) onError(error)
    const showError = config.showError != null ? config.showError : defaultShowError
    if (showError && error.message !== '') {
      uni.showToast({ title: error.message, icon: 'none' })
    }
    return Promise.reject(error)
  }

  async function dispatch<T = any>(config: HttpRequestConfig): Promise<T> {
    let current = config
    for (let i = 0; i < requestInterceptors.length; i++) {
      current = await requestInterceptors[i](current)
    }

    const useBase = current.baseURL != null ? current.baseURL : baseURL
    let url = joinURL(useBase, current.url)
    if (current.params != null) url = appendParams(url, current.params)

    const showLoading = current.loading === true
    if (showLoading) {
      uni.showLoading({ title: current.loadingText != null ? current.loadingText : '加载中' })
    }

    try {
      const raw: any = await new Promise((resolve, reject) => {
        uni.request({
          url: url,
          method: (current.method != null ? current.method : 'GET') as any,
          data: current.data != null ? current.data : {},
          header: mergeHeader(current),
          timeout: current.timeout != null ? current.timeout : defaultTimeout,
          success: (res: any) => resolve(res),
          fail: (err: any) => reject(err)
        })
      })

      let response: HttpResponse = {
        data: parseBody(raw.data),
        statusCode: raw.statusCode != null ? Number(raw.statusCode) : 0,
        header: raw.header != null ? raw.header : {},
        config: current
      }
      for (let i = 0; i < responseInterceptors.length; i++) {
        response = await responseInterceptors[i](response)
      }
      if (response.statusCode < 200 || response.statusCode >= 300) {
        throw {
          type: 'http',
          message: statusMessage(response.statusCode),
          statusCode: response.statusCode,
          bizCode: -1,
          data: response.data,
          config: current
        } as HttpError
      }
      return (current.raw === true ? response : unwrap(current, response)) as T
    } catch (e: any) {
      return finalizeError(e, current)
    } finally {
      if (showLoading) uni.hideLoading()
    }
  }

  function toConfig(url: string, method: RequestMethod, config?: Partial<HttpRequestConfig>): HttpRequestConfig {
    const next: HttpRequestConfig = { url: url, method: method }
    if (config != null) {
      if (config.params != null) next.params = config.params
      if (config.header != null) next.header = config.header
      if (config.timeout != null) next.timeout = config.timeout
      if (config.baseURL != null) next.baseURL = config.baseURL
      if (config.loading != null) next.loading = config.loading
      if (config.loadingText != null) next.loadingText = config.loadingText
      if (config.raw != null) next.raw = config.raw
      if (config.successCode != null) next.successCode = config.successCode
      if (config.codeKey != null) next.codeKey = config.codeKey
      if (config.messageKey != null) next.messageKey = config.messageKey
      if (config.dataKey != null) next.dataKey = config.dataKey
      if (config.showError != null) next.showError = config.showError
    }
    return next
  }

  function withBodyMethod(method: RequestMethod) {
    return <T = any>(url: string, data?: any, config?: Partial<HttpRequestConfig>): Promise<T> => {
      const next = toConfig(url, method, config)
      if (data !== undefined) next.data = data
      return dispatch<T>(next)
    }
  }

  function withQueryMethod(method: RequestMethod) {
    return <T = any>(url: string, config?: Partial<HttpRequestConfig>): Promise<T> => {
      return dispatch<T>(toConfig(url, method, config))
    }
  }

  /** 上传：返回解析后的响应体，业务码规则与 request 一致。 */
  async function upload<T = any>(url: string, filePath: string, formData?: Record<string, any>, config?: Partial<HttpRequestConfig>): Promise<T> {
    const next: HttpRequestConfig = { url: url, method: 'POST' }
    if (config != null) {
      if (config.header != null) next.header = config.header
      if (config.timeout != null) next.timeout = config.timeout
      if (config.baseURL != null) next.baseURL = config.baseURL
      if (config.loading != null) next.loading = config.loading
      if (config.loadingText != null) next.loadingText = config.loadingText
      if (config.successCode != null) next.successCode = config.successCode
      if (config.showError != null) next.showError = config.showError
    }
    let current = next
    for (let i = 0; i < requestInterceptors.length; i++) {
      current = await requestInterceptors[i](current)
    }
    let fullURL = joinURL(current.baseURL != null ? current.baseURL : baseURL, current.url)
    if (current.params != null) fullURL = appendParams(fullURL, current.params)
    const showLoading = current.loading === true
    if (showLoading) {
      uni.showLoading({ title: current.loadingText != null ? current.loadingText : '上传中' })
    }
    try {
      const raw: any = await new Promise((resolve, reject) => {
        uni.uploadFile({
          url: fullURL,
          filePath: filePath,
          name: 'file',
          formData: formData != null ? formData : {},
          header: mergeHeader(current),
          timeout: current.timeout != null ? current.timeout : defaultTimeout,
          success: (res: any) => resolve(res),
          fail: (err: any) => reject(err)
        })
      })
      const response: HttpResponse = {
        data: parseBody(raw.data),
        statusCode: raw.statusCode != null ? Number(raw.statusCode) : 0,
        header: raw.header != null ? raw.header : {},
        config: current
      }
      if (response.statusCode < 200 || response.statusCode >= 300) {
        throw {
          type: 'http',
          message: statusMessage(response.statusCode),
          statusCode: response.statusCode,
          bizCode: -1,
          data: response.data,
          config: current
        } as HttpError
      }
      return (current.raw === true ? response : unwrap(current, response)) as T
    } catch (e: any) {
      return finalizeError(e, current)
    } finally {
      if (showLoading) uni.hideLoading()
    }
  }

  /** 下载：返回临时文件路径，失败统一 reject 为 HttpError。 */
  async function download(url: string, config?: Partial<HttpRequestConfig>): Promise<string> {
    const next: HttpRequestConfig = { url: url, method: 'GET' }
    if (config != null) {
      if (config.header != null) next.header = config.header
      if (config.timeout != null) next.timeout = config.timeout
      if (config.baseURL != null) next.baseURL = config.baseURL
      if (config.showError != null) next.showError = config.showError
    }
    const fullURL = joinURL(next.baseURL != null ? next.baseURL : baseURL, next.url)
    try {
      const raw: any = await new Promise((resolve, reject) => {
        uni.downloadFile({
          url: fullURL,
          header: mergeHeader(next),
          timeout: next.timeout != null ? next.timeout : defaultTimeout,
          success: (res: any) => resolve(res),
          fail: (err: any) => reject(err)
        })
      })
      if (raw.statusCode != null && (raw.statusCode < 200 || raw.statusCode >= 300)) {
        throw {
          type: 'http',
          message: statusMessage(Number(raw.statusCode)),
          statusCode: Number(raw.statusCode),
          bizCode: -1,
          data: raw,
          config: next
        } as HttpError
      }
      return String(raw.tempFilePath != null ? raw.tempFilePath : '')
    } catch (e: any) {
      return finalizeError(e, next)
    }
  }

  return {
    request: <T = any>(config: HttpRequestConfig): Promise<T> => dispatch<T>(config),
    get: withQueryMethod('GET'),
    post: withBodyMethod('POST'),
    put: withBodyMethod('PUT'),
    delete: withQueryMethod('DELETE'),
    patch: withBodyMethod('PATCH'),
    head: withQueryMethod('HEAD'),
    upload: upload,
    download: download,
    interceptors: {
      request: {
        use(fn: RequestInterceptor) {
          requestInterceptors.push(fn)
        },
        eject(fn: RequestInterceptor) {
          const index = requestInterceptors.indexOf(fn)
          if (index >= 0) requestInterceptors.splice(index, 1)
        }
      },
      response: {
        use(onFulfilled: ResponseInterceptor, onRejected?: ResponseErrorInterceptor) {
          responseInterceptors.push(onFulfilled)
          if (onRejected != null) responseErrorInterceptors.push(onRejected)
        },
        eject(onFulfilled: ResponseInterceptor, onRejected?: ResponseErrorInterceptor) {
          const i = responseInterceptors.indexOf(onFulfilled)
          if (i >= 0) responseInterceptors.splice(i, 1)
          if (onRejected != null) {
            const j = responseErrorInterceptors.indexOf(onRejected)
            if (j >= 0) responseErrorInterceptors.splice(j, 1)
          }
        }
      }
    }
  }
}

/** 默认实例：App.uvue 的 onLaunch 里挂一次拦截器即可全局生效。 */
export const http = createRequest({ timeout: 15000, showError: true })
