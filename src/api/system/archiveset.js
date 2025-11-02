import request from '@/utils/request'

// 查询案卷目录配置列表
export function listArchiveset(query) {
  return request({
    url: '/system/archiveset/list',
    method: 'get',
    params: query
  })
}

// 查询案卷目录配置详细
export function getArchiveset(archivesetId) {
  return request({
    url: '/system/archiveset/' + archivesetId,
    method: 'get'
  })
}

// 新增案卷目录配置
export function addArchiveset(data) {
  return request({
    url: '/system/archiveset',
    method: 'post',
    data: data
  })
}

// 修改案卷目录配置
export function updateArchiveset(data) {
  return request({
    url: '/system/archiveset',
    method: 'put',
    data: data
  })
}

// 删除案卷目录配置
export function delArchiveset(archivesetId) {
  return request({
    url: '/system/archiveset/' + archivesetId,
    method: 'delete'
  })
}
