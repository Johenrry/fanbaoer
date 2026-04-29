
<script>
	export default {
		onLaunch: function() {
			console.log('App Launch')
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		},
		
		//全局变量
		globalData:{
			baseUrl:'http://localhost:8080/api',
			// baseUrl:'https://www.ydyykf.top/api',
			accountInfo:null,//账户信息
			userInfo:null,//用户信息
			userHadit:null,//用户习惯
			customMeal:null,//定制食谱信息
			//用户个人测评信息记录
			personalAnswerInfo:{
				accountId:0, //账户id 
				birthday:'', //生日
				gender:0, //性别 0男 1女
				height:0, //身高
				selectedList:[], //问题选项
				userHadit:{ //用户习惯
					userActivityLevel:'',//活动水平
					userEatHabit:'', //饮食习惯
					userTarget:'' ,//运动目标
					userTargetType:0 //	目标类型(1:减肥2:更健康3:身体排毒4:更有活力)
				}, 
				weight:0 //体重
			},
			//饮食分享用户添加的信息
			shareFood:{
				foodList:[],//饮食分享中的食材信息
				includeCalorie:0, //所含卡路里
				includeCarbs:0, //所含碳水化合物
				includeFat:0, //所含脂肪
				includeProtein:0, //所含蛋白质
				recipeSharingImage:'', //照片
				recipeSharingTitle:'', //标题 15字
				recipeSharingType:0, //餐食类型 1早餐 2午餐 3晚餐
				userId:0 //用户id 
			}
			
		}

	}
</script>

<style lang="scss">
		
	/* 全局字体 */
	@font-face {
	  font-family: 'MyCustomFont';
	  src: url('@/static/fonts/YSHaoShenTi-2.ttf') format('truetype');
	  font-weight: normal;
	  font-style: normal;
	}
	
	body {
		/* 全局字体使用 */
	  font-family: 'MyCustomFont', sans-serif;
	  /* 全局背景颜色覆盖 */
	  position: fixed;
	  top: 0;
	  left: 0;
	  right: 0;
	  bottom: 0;
	  z-index: -1;
	  background-color: #fcfceb;
	}
	/*每个页面公共css */
	
</style>
