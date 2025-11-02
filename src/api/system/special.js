import request from '@/utils/request'

// 查询专门档案 案卷管理列表
export function listArch(query) {
    return request({
        url: '/system/ZmPaperManagement/list',
        method: 'get',
        params: query
    })
}

// 查询专门档案 案卷管理详细
export function getArch(id) {
    return request({
        url: '/system/ZmPaperManagement/' + id,
        method: 'get'
    })
}

// 新增专门档案 案卷管理
export function addArch(data) {
    return request({
        url: '/system/ZmPaperManagement',
        method: 'post',
        data: data
    })
}

// 修改专门档案 案卷管理
export function updateArch(data) {
    return request({
        url: '/system/ZmPaperManagement',
        method: 'put',
        data: data
    })
}

// 删除专门档案 案卷管理
export function delArch(id) {
    return request({
        url: '/system/ZmPaperManagement/' + id,
        method: 'delete'
    })
}

// 按案卷题名查询案卷管理列表
export function listArchByName(query) {
    return request({
      url: '/system/ZmPaperManagement/listByName',
      method: 'get',
      params: query
    })
}

// 申请归档
export function updateApply(ids) {
    return request({
      url: '/system/ZmPaperManagement/apply/' + ids,
      method: 'put'
    })
  }
    // 归档通过
  export function updateApprove(ids) {
    return request({
      url: '/system/ZmPaperManagement/approve/' + ids,
      method: 'put'
    })
  }
  // 归档拒绝
  export function updateReject(ids) {
    return request({
      url: '/system/ZmPaperManagement/reject/' + ids,
      method: 'put'
    })
  }