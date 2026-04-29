// 引入 request 文件
import request from "@/util/request.js"

//修改性别
export function updateUserGender(userInfo) {
	return request({
		url: '/user/updateById',
		method: 'POST',
		data:userInfo
	})
}

// 修改身高
export function updateUserHeight(userInfo) {
	return request({
		url: '/user/updateById',
		method: 'POST',
		data:userInfo
	})
}

//修改出生日期
export function updateUserBirthday(userInfo) {
	return request({
		url: '/user/updateById',
		method: 'POST',
		data:userInfo
	})
}

//修改体重
export function updateUserWeight(userInfo) {
	return request({
		url: '/user/updateById',
		method: 'POST',
		data:userInfo
	})
}