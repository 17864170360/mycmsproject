import request from '@/utils/request'

// 查询照片档案  独立的列表
export function listFileD(query) {
    return request({
        url: '/system/RecKjPaperManagementD/list',
        method: 'get',
        params: query
    })
}

// 查询照片档案  独立的详细
export function getFileD(id) {
    return request({
        url: '/system/RecKjPaperManagementD/' + id,
        method: 'get'
    })
}

// 新增照片档案  独立的
export function addFileD(data) {
    return request({
        url: '/system/RecKjPaperManagementD',
        method: 'post',
        data: data
    })
}

// 修改照片档案  独立的
export function updateFileD(data) {
    return request({
        url: '/system/RecKjPaperManagementD',
        method: 'put',
        data: data
    })
}
// 修改照片档案 独立的 批量上传
export function multFile(data) {
  return request({
      url: '/system/RecKjPaperManagementD/multFile',
      method: 'post',
      data: data
  })
}
// 删除照片档案  独立的
export function delFileD(id) {
    return request({
        url: '/system/RecKjPaperManagementD/' + id,
        method: 'delete'
    })
}
// 申请归档
export function updateApply(ids) {
    return request({
      url: '/system/RecKjPaperManagementD/apply/' + ids,
      method: 'put'
    })
  }
    // 归档通过
  export function updateApprove(ids) {
    return request({
      url: '/system/RecKjPaperManagementD/approve/' + ids,
      method: 'put'
    })
  }
  // 归档拒绝
  export function updateReject(ids) {
    return request({
      url: '/system/RecKjPaperManagementD/reject/' + ids,
      method: 'put'
    })
  }
