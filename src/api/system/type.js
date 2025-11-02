import request from '@/utils/request'

// 查询档案分类列表
export function listType(query) {
  return request({
    url: '/system/type/list',
    method: 'get',
    params: query
  })
}

// 查询档案分类详细
export function getType(typeId) {
  return request({
    url: '/system/type/' + typeId,
    method: 'get'
  })
}

// 查询建档标识档案
export function getFlagType(query) {
  return request({
    url: '/system/type/flag',
    method: 'get',
    params: query
  })
}

// 新增档案分类
export function addType(data) {
  return request({
    url: '/system/type',
    method: 'post',
    data: data
  })
}

// 修改档案分类
export function updateType(data) {
  return request({
    url: '/system/type',
    method: 'put',
    data: data
  })
}

// 删除档案分类
export function delType(typeId) {
  return request({
    url: '/system/type/' + typeId,
    method: 'delete'
  })
}

// 查询部门下拉树结构
export function treeselect(query) {
  return request({
    url: '/system/type/treeselect',
    method: 'get',
    params: query
  })
}

