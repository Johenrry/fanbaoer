// 全局请求封装
var baseUrl = getApp().globalData.baseUrl

// const base_url = 'https://www.ydyykf.top/'
// const base_url = 'http://localhost:8080/api'
const base_url = baseUrl

const service = (options) => {
	return new Promise((resolve, reject) => {
		// 开始请求 出现Loading
		uni.showLoading({
			title: '加载中...'
		});
		uni.request({
			url: base_url + options.url, //接口地址：前缀+方法中传入的地址
			method: options.method || 'GET', //请求方法：传入的方法或者默认是“GET”
			data: options.data || {}, //传递参数：传入的参数或者默认传递空集合 
			header: {
				authorization: 'Bearer ' + uni.getStorageSync('token') //自定义请求头信息 
			},
			success: (res) => {
				uni.hideLoading();
				if(res.statusCode != 200){
					uni.showToast({
						title:'获取数据失败',
						icon:'none'
					})
				}
				resolve(res)
			},
			// 这里的接口请求，如果出现问题就输出接口请求失败
			fail: (err) => {
				uni.hideLoading();
				uni.showToast({
					title: '获取失败',
					icon: 'none'
				})
				reject(err)
			}
		})
	})
}

export default service