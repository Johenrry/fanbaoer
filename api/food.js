// 引入 request 文件
import request from "@/util/request.js"

//模糊搜索食材
export function selectAllFoodByBlur(foodName) {
	return request({
		url: '/food/selectAllFoodByBlur',
		method: 'POST',
		data:{
			foodName
		}
	})
}

//根据 foodId 获取食材详情页
export function selectByFoodId(foodId) {
	return request({
		url: `/food/queryById?foodId=${foodId}`,
		method: 'POST'
	})
}

//根据foodCategory获取食物信息
export function getAllByfoodCategory(foodCategory) {
	return request({
		url: '/food/selectAllByField',
		method: 'POST',
		data:{
			foodCategory
		}
	})
}