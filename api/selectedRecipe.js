// 引入 request 文件
import request from "@/util/request.js"


//根据userId 查询当前用户已选食谱信息
export function getUserSelectedRecipeByUserId(userId) {
	return request({
		url: `/userSelectedRecipe/queryByUserId?userId=${userId}`,
		method: 'POST',
		
	})
}

//为用户添加已选食谱信息
export function addUserSelectedRecipe(obj) {
	return request({
		url: '/userSelectedRecipe/add',
		method: 'POST',
		data:obj
	})
}

//修改定制食谱信息
export function updateUserSelectedRecipe(obj) {
	return request({
		url: '/userSelectedRecipe/updateById',
		method: 'POST',
		data:obj
	})
}


//停用用户已选食谱信息
export function shutDownRecipeByUserId(userId) {
	return request({
		url: `/userSelectedRecipe/shutDownByUserId?userId=${userId}`,
		method: 'POST',
	})
}

//为定制食谱打分
export function markRecipe(userId,recipeId,mark) {
	return request({
		url: `/customRecipeRecord/markForRecipe?userId=${userId}&recipeId=${recipeId}&mark=${mark}`,
		method: 'POST',
	})
}

