
/* 登录页接口 */
// 引入 request 文件
import request from "@/util/request.js"

//移动端登录
export function login(password,userName) {
	return request({
		url: `/account/mobileLogin?password=${password}&userName=${userName}`,
		method: 'POST'
	})
}

//根据token获取账户+用户信息
export function loginByToken(token) {
	return request({
		url: `/account/getUserInfoByToken?token=${token}`,
		method: 'POST',
		data:{
			token
		}
	})
}
