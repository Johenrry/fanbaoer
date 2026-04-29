// 引入 request 文件
import request from "@/util/request.js"

//根据用户偏好推荐食谱信息
export function getRecipeByrecipeType(recipeType) {
	return request({
		url: "/recipe/selectAllByField",
		method: 'POST',
		data:{
			recipeType:recipeType
		}
	})
}

//根据recipeId获取食谱信息
export function getRecipeInfoByRecipeId(recipeId) {
	return request({
		url: `/recipe/queryById?recipeId=${recipeId}`,
		method: 'POST',
	})
}

//定制化生成食谱
export function customRecipe(obj) {
	return request({
		url: "/topic/customRecipe",
		method: 'POST',
		data:obj
	})
}

// 根据 userId 获取用户已选在用的食谱表
export function getUserSelectedByUserId(userId) {
	return request({
		url: `/userSelectedRecipe/queryByUserId?userId=${userId}`,
		method: 'POST',
	})
}

// 根据userId 获取用户所有生成的 定制食谱记录
export function getCustomHistoryByUserId(userId) {
	return request({
		url: '/customRecipeRecord/selectAllByField',
		method: 'POST',
		data:{
			userId
		}
	})
}
