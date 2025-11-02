import request from '@/utils/request'

// 查询专门档案  独立的列表
export function listFileD(query) {
    return request({
        url: '/system/RecZmPaperManagementD/list',
        method: 'get',
        params: query
    })
}

// 查询专门档案  独立的详细
export function getFileD(id) {
    return request({
        url: '/system/RecZmPaperManagementD/' + id,
        method: 'get'
    })
}

// 新增专门档案  独立的
export function addFileD(data) {
    return request({
        url: '/system/RecZmPaperManagementD',
        method: 'post',
        data: data
    })
}

// 修改专门档案  独立的
export function updateFileD(data) {
    return request({
        url: '/system/RecZmPaperManagementD',
        method: 'put',
        data: data
    })
}
// 修改专门档案 独立的 批量上传
export function multFile(data) {
  return request({
      url: '/system/RecZmPaperManagementD/multFile',
      method: 'post',
      data: data
  })
}
// 删除专门档案  独立的
export function delFileD(id) {
    return request({
        url: '/system/RecZmPaperManagementD/' + id,
        method: 'delete'
    })
}
// 申请归档
export function updateApply(ids) {
    return request({
      url: '/system/RecZmPaperManagementD/apply/' + ids,
      method: 'put'
    })
  }
    // 归档通过
  export function updateApprove(ids) {
    return request({
      url: '/system/RecZmPaperManagementD/approve/' + ids,
      method: 'put'
    })
  }
  // 归档拒绝
  export function updateReject(ids) {
    return request({
      url: '/system/RecZmPaperManagementD/reject/' + ids,
      method: 'put'
    })
  }
