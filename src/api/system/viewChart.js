import request from '@/utils/request'

// 按部门统计：案卷，卷内
export function listByDept(query) {
  return request({
    url: '/system/cart/byDept',
    method: 'get',
    params: query
  })
}

// 按档案期限统计：案卷，卷内
export function listByLimit(query) {
  return request({
    url: '/system/cart/byLimit',
    method: 'get',
    params: query
  })
}

// 按档案类型统计：案卷，卷内
export function listByType(query) {
  return request({
    url: '/system/cart/byType',
    method: 'get',
    params: query
  })
}

// 按档案类型统计：归档案卷+卷内
export function listTypeArch(query) {
  return request({
    url: '/system/cart/byTypeArch',
    method: 'get',
    params: query
  })
}

// 按档案类型统计：年度利用
export function listTypeSearch(query) {
  return request({
    url: '/system/cart/byTypeSearch',
    method: 'get',
    params: query
  })
}

// 按年度统计：年度利用
export function listYearSearch(query) {
  return request({
    url: '/system/cart/byYearSearch',
    method: 'get',
    params: query
  })
}

