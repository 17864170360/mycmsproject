import request from '@/utils/request'

// 查询科技档案 卷内管理列表
export function listFile(query) {
    return request({
        url: '/system/RecKejiInsideManagement/list',
        method: 'get',
        params: query
    })
}

// 查询科技档案 卷内管理详细
export function getFile(id) {
    return request({
        url: '/system/RecKejiInsideManagement/' + id,
        method: 'get'
    })
}

// 新增科技档案 卷内管理
export function addFile(data) {
    return request({
        url: '/system/RecKejiInsideManagement',
        method: 'post',
        data: data
    })
}

// 修改科技档案 卷内管理 
export function updateFile(data) {
    return request({
        url: '/system/RecKejiInsideManagement',
        method: 'put',
        data: data
    })
}

// 修改科技档案 卷内管理 批量上传
export function multFile(data) {
    return request({
        url: '/system/RecKejiInsideManagement/multFile',
        method: 'post',
        data: data
    })
}

// 删除科技档案 卷内管理
export function delFile(id) {
    return request({
        url: '/system/RecKejiInsideManagement/' + id,
        method: 'delete'
    })
}
