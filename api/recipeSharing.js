// 引入 request 文件
import request from "@/util/request.js"


//模糊搜索食材
export function selectByRecipeSharingId(recipeSharingId) {
	return request({
		url: `/recipeSharing/queryById?recipeSharingId=${recipeSharingId}`,
		method: 'POST',
	})
}

//添加饮食分享内容
export function addRecipeSharing(obj) {
	return request({
		url: '/recipeSharing/add',
		method: 'POST',
		data:obj
	})
}

//根据userId 获取用户的饮食分享内容
export function getShareingRecipeByUserId(userId) {
	return request({
		url: '/recipeSharing/selectAllByField',
		method: 'POST',
		data:{
			userId
		}
	})
}

//根据recipeSharingId 删除饮食分享内容
export function deleteByRecipeSharingId(recipeSharingId) {
	return request({
		url: `/recipeSharing/deleteById?recipeSharingId=${recipeSharingId}`,
		method: 'POST'
	})
}