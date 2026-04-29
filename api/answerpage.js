// 引入 request 文件
import request from "@/util/request.js"




export function upload(upload_answer) {
	return request({
		url: "/answerHistory/addAnswerHistory",
		method: 'POST',
    data:upload_answer
	})
}



export function getAnswerHistory(answerHistoryId) {
	return request({
		url: `/answerHistory/selectByAnswerHistoryId?answerHistoryId=${answerHistoryId}`,
		method: 'POST',
	})
}

//根据字段查询获取全部 个人测评 类型的 题目信息
export function getAllPersonTopic() {
	return request({
		url: `/topic/selectAllByField`,
		method: 'POST',
		data:{
			topicType:1
		}
	})
}

//个人测评 测评结果 接口

export function personalTopicResult(info) {
	return request({
		url: `/topic/evaluationResult`,
		method: 'POST',
		data:info
	})
}

//定制食谱问题
export function getAllCustomRequestion() {
	return request({
		url: `/topic/selectAllByField`,
		method: 'POST',
		data:{
			topicType:2
		}
	})
}