// 引入 request 文件
import request from "@/util/request.js"


// 根据用户id查询饮水量
export function getDrinkingRecordByUserId(userId) {
  return request({
    url: "/mealBack/api/dringkingRecord/selectAllByField",
    method: 'POST',
    data: { userId } // 传递请求条件
  });
}

// 添加喝水记录
export function addDrinkingRecord(record) {
  return request({
    url: "/mealBack/api/dringkingRecord/add",
    method: 'POST',
    data: record // 传递新记录数据
  });
}

// 更新喝水记录
export function updateDrinkingRecord(record) {
  return request({
    url: "/mealBack/api/dringkingRecord/updateById",
    method: 'POST',
    data: record // 传递更新记录数据
  });
}