import Taro from '@tarojs/taro'

/**
 * 请求配置接口
 */
export interface RequestConfig {
  url: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'
  data?: any
  header?: Record<string, string>
  timeout?: number
}

/**
 * 通用请求响应接口
 */
export interface RequestResponse<T = any> {
  code: number
  data: T
  message?: string
}

/**
 * 基于 Taro.request 的通用请求封装
 *
 * @param config - 请求配置
 * @returns Promise<RequestResponse<T>>
 *
 * @example
 * ```ts
 * const response = await request<UserInfo>({
 *   url: '/user/info',
 *   method: 'GET',
 * })
 * ```
 */
export function request<T = any>(config: RequestConfig): Promise<T> {
  const { url, method = 'GET', data, header = {}, timeout = 10000 } = config

  return new Promise((resolve, reject) => {
    Taro.request({
      url,
      method: method as any,
      data,
      header: {
        'Content-Type': 'application/json',
        ...header,
      },
      timeout,
      success: res => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          // 假设后端返回的数据结构为 { code, data, message }
          const response = res.data as RequestResponse<T>
          if (response.code === 200 || response.code === 0) {
            resolve(response.data)
          } else {
            // 业务错误
            const error = new Error(response.message || '请求失败')
            reject(error)
          }
        } else {
          // HTTP 错误
          reject(new Error(`请求失败: ${res.statusCode}`))
        }
      },
      fail: err => {
        reject(err)
      },
    })
  })
}

