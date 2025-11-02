import request from '@/utils/request'

// 查询专门档案 卷内管理列表
export function listFile(query) {
    return request({
        url: '/system/ZmInsideManagement/list',
        method: 'get',
        params: query
    })
}

// 查询专门档案 卷内管理详细
export function getFile(id) {
    return request({
        url: '/system/ZmInsideManagement/' + id,
        method: 'get'
    })
}

// 新增专门档案 卷内管理
export function addFile(data) {
    return request({
        url: '/system/ZmInsideManagement',
        method: 'post',
        data: data
    })
}

// 修改专门档案 卷内管理 
export function updateFile(data) {
    return request({
        url: '/system/ZmInsideManagement',
        method: 'put',
        data: data
    })
}

// 修改专门档案 卷内管理 批量上传
export function multFile(data) {
    return request({
        url: '/system/ZmInsideManagement/multFile',
        method: 'post',
        data: data
    })
}

// 删除专门档案 卷内管理
export function delFile(id) {
    return request({
        url: '/system/ZmInsideManagement/' + id,
        method: 'delete'
    })
}
