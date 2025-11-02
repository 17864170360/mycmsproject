import request from '@/utils/request'

// 新增借阅管理
export function searchElect(data) {
    return request({
        url: '/es/searchElect',
        method: 'post',
        data: data
    })
}
