import request from '@/utils/request'
import requestForm from "@/utils/requestForm";
//查询档案类型分布接口
/**
 * 多分区表格API脚本
 * 格式说明：每个分区独立查询接口，统一保存/删除接口
 */
// import request from '@/utils/request'; // 若依框架默认请求工具

// ====================== 分区一 API ======================
/**
 * 分区一：查询数据列表
 * @param {Object} query 查询参数（如分页、筛选条件）
 * @returns {Promise} 请求Promise
 */
export function getPartition1Data(query) {
  return request({
    url: '/system/archiveType/list', // 分区一专属查询接口（按实际接口调整）
    method: 'get',
    params: query
  });
}

export function savePartition1Data(data) {
  return request({
    url: '/system/archiveType/batch', // 分区一专属查询接口（按实际接口调整）
    method: 'post',
    data: data
  });
}
// ====================== 分区二 API ======================
/**
 * 分区二：查询数据列表
 * @param {Object} query 查询参数
 * @returns {Promise} 请求Promise
 */
export function getPartition2Data(query) {
  return request({
    url: '/system/collectionAmount/list', // 分区二专属查询接口
    method: 'get',
    params: query
  });
}

// ====================== 分区三 API ======================
export function getPartition3Data(query) {
  return request({
    url: '/archive/utilizationStats/list', // 分区三专属查询接口
    method: 'get',
    params: query
  });
}

// ====================== 分区四 API ======================
export function getPartition4Data(query) {
  return request({
    url: '/system/storageTypeStat/list', // 分区四专属查询接口
    method: 'get',
    params: query
  });
}

// ====================== 分区五 API ======================
export function getPartition5Data(query) {
  return request({
    url: '/system/archiveDigitizationStat/list', // 分区五专属查询接口
    method: 'get',
    params: query
  });
}

// ====================== 分区六 API ======================
export function getPartition6Data(query) {
  return request({
    url: '/archive/usageStats/list', // 分区六专属查询接口
    method: 'get',
    params: query
  });
}

// ====================== 分区七 API ======================
export function getPartition7Data(query) {
  return request({
    url: '/system/warehouseShelfStat/list', // 分区七专属查询接口
    method: 'get',
    params: query
  });
}

// ====================== 分区八 API ======================
export function getPartition8Data(query) {
  return request({
    url: '/system/archiveReceiveStat/list', // 分区八专属查询接口
    method: 'get',
    params: query
  });
}

// ====================== 分区九 API ======================
export function getPartition9Data(query) {
  return request({
    url: '/archive/usagePurpose/list', // 分区九专属查询接口
    method: 'get',
    params: query
  });
}

export function getPartition10Data(query) {
  return request({
    url: '/system/systable/list', // 分区十专属查询接口
    method: 'get',
    params: query
  });
}
// ====================== 通用保存/删除 API ======================
/**
 * 通用：保存指定分区的所有表格数据（批量提交）
 * @param {Number} partitionNum 分区编号（1-9）
 * @param {Array} data 分区表格完整数据数组
 * @returns {Promise} 请求Promise
 */
export function savePartitionData(partitionNum, data) {
  // 按分区路由到对应保存接口
  const urlMap = {
    1: '/system/archiveType/saveBatch', // 分区一专属保存接口
    2: '/system/collectionAmount/batchSave',
    3: '/archive/utilizationStats/batchSave',
    4: '/system/storageTypeStat/batchSave',
    5: '/system/archiveDigitizationStat/batchSave',
    6: '/archive/usageStats/batchSave',
    7: '/system/warehouseShelfStat/batchSave',
    8: '/system/archiveReceiveStat/batchSave',
    9: '/archive/usagePurpose/batchSave',
    10: '/system/systable/batchSave'

  };

  return request({
    url: urlMap[partitionNum],
    method: 'post',
    data: data // 传递整个表格数组给后端
  });
}

/**
 * 通用：删除指定分区的单条数据（前端删除后，最终通过保存接口同步到后端）
 * 说明：此接口可选，若需实时删除可调用；若仅前端删除，保存时后端按完整数组处理即可
 * @param {Number} partitionNum 分区编号
 * @param {String/Number} id 数据ID
 * @returns {Promise} 请求Promise
 */
export function deletePartitionData(partitionNum, id) {
  const urlMap = {
    1: '/system/archiveType/remove',
    2: '/system/collectionAmount/remove',
    3: '/system/partition3/remove',
    4: '/system/partition4/remove',
    5: '/system/partition5/remove',
    6: '/system/partition6/remove',
    7: '/system/partition7/remove',
    8: '/system/partition8/remove',
    9: '/system/partition9/remove'
  };

  return request({
    url: `${urlMap[partitionNum]}/${id}`,
    method: 'delete'
  });
}