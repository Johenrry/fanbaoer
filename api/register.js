// 引入 request 文件
import request from "@/util/request.js"

//添加新账户信息
export function registerAccount(newAccount) {
	return request({
		url: "/account/add",
		method: 'POST',
		data:newAccount
	})
}

