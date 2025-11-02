import request from '@/utils/request'

// 查询业务表管理列表
export function listTable(query) {
    return request({
        url: '/tool/table/list',
        method: 'get',
        params: query
    })
}

// 查询业务表管理详细
export function getTable(id) {
    return request({
        url: '/tool/table/' + id,
        method: 'get'
    })
}

// 新增业务表管理
export function addTable(data) {
    return request({
        url: '/tool/table',
        method: 'post',
        data: data
    })
}

// 修改业务表管理
export function updateTable(data) {
    return request({
        url: '/tool/table',
        method: 'put',
        data: data
    })
}

// 删除业务表管理
export function delTable(id) {
    return request({
        url: '/tool/table/' + id,
        method: 'delete'
    })
}
