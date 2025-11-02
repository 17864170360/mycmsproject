import request from '@/utils/request'

// 查询动态字段管理列表
export function listProp(query) {
    return request({
        url: '/tool/prop/list',
        method: 'get',
        params: query
    })
}

// 查询动态字段管理列表 馆藏
export function listPropBook(data) {
    return request({
        url: '/tool/prop/listbook',
        method: 'post',
        data: data
    })
}

// 查询动态字段管理详细
export function getProp(id) {
    return request({
        url: '/tool/prop/' + id,
        method: 'get'
    })
}

// 新增动态字段管理
export function addProp(data) {
    return request({
        url: '/tool/prop',
        method: 'post',
        data: data
    })
}

// 修改动态字段管理
export function updateProp(data) {
    return request({
        url: '/tool/prop',
        method: 'put',
        data: data
    })
}

// 删除动态字段管理
export function delProp(id) {
    return request({
        url: '/tool/prop/' + id,
        method: 'delete'
    })
}
