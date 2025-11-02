import request from '@/utils/request'
// 按单位工程名称查询项目工程管理列表
export function listEnginByName(query) {
  return request({
    url: '/system/engin/listByName',
    method: 'get',
    params: query
  })
}

// 查询项目工程管理列表
export function listEngin(query) {
  return request({
    url: '/system/engin/list',
    method: 'get',
    params: query
  })
}

// 查询项目工程管理详细
export function getEngin(enginId) {
  return request({
    url: '/system/engin/' + enginId,
    method: 'get'
  })
}

// 新增项目工程管理
export function addEngin(data) {
  return request({
    url: '/system/engin',
    method: 'post',
    data: data
  })
}

// 修改项目工程管理
export function updateEngin(data) {
  return request({
    url: '/system/engin',
    method: 'put',
    data: data
  })
}

// 删除项目工程管理
export function delEngin(enginId) {
  return request({
    url: '/system/engin/' + enginId,
    method: 'delete'
  })
}

// 查询柱状图、饼状图信息
export function listEnginBar(query) {
  return request({
    url: '/system/engin/bar',
    method: 'get',
    params: query
  })
}