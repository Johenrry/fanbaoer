// 引入 request 文件
import request from "@/util/request.js"


//获取全部饮食分享内容
export function getAllRecipeSharing() {
	return request({
		url: '/recipeSharing/selectAllByField',
		method: 'POST',
		
	})
}
//获取 制定餐食类型的饮食分享内容
export function getAllRecipeSharingByType(type) {
	return request({
		url: '/recipeSharing/selectAllByField',
		method: 'POST',
		data:{
			recipeSharingType:type
		}
	})
}