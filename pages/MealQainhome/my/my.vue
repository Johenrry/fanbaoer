<template>
	<view class="box">
		<!-- 用户展示栏 -->
		<view class="userShowModule">
			<!-- 用户名 -->
			<view class="userName">"{{userInfo.nickname}}"的个人空间</view>
			<image class="userIcon" src="../../../static/Minehome.png" mode=""></image>
		</view>
		<!-- 个人档案 -->
		<view class="userInfoModule">
			<view class="userInfoTitle">个人档案</view>

			<!-- 性别 -->
			<view class="userInfoItemModule">
				<!-- 左 -->
				<view class="ItemLeftBox">
					<image class="ItemLeftIcon" src="../../../static/gender.png" mode=""></image>
					<view class="ItemLeftText">性别</view>
				</view>
				<!-- 右 -->
				<view class="ItemRightModule" @click="showActionSheet">
					<view class="ItemRightText" :style="{ display: userInfo.gender === 0 ? 'block' : 'none' }">男</view>
					<view class="ItemRightText" :style="{ display: userInfo.gender === 1 ? 'block' : 'none' }">女</view>
					<image class="ItemRightIcon" src="../../../static/toRight.png" mode=""></image>
				</view>
			</view>


			<!-- 身高 -->
			<view class="userInfoItemModule">
				<!-- 左 -->
				<view class="ItemLeftBox">
					<image class="ItemLeftIcon" src="../../../static/tall.png" mode=""></image>
					<view class="ItemLeftText">身高</view>
				</view>
				<!-- 右 -->
				<view class="ItemRightModule" @click="openHeightPicker">
					<view class="ItemRightText">{{userInfo.height}}cm</view>
					<image class="ItemRightIcon" src="../../../static/toRight.png" mode=""></image>
				</view>
			</view>


			<!-- 出生日期 -->
			<view class="userInfoItemModule">
				<!-- 左 -->
				<view class="ItemLeftBox">
					<image class="ItemLeftIcon" src="../../../static/birthday.png" mode=""></image>
					<view class="ItemLeftText">出生日期</view>
				</view>
				<!-- 右 -->
				<view class="ItemRightModule" @click="openDatePicker">
					<view class="ItemRightText">{{userInfo.birthday}}</view>
					<image class="ItemRightIcon" src="../../../static/toRight.png" mode=""></image>
				</view>
			</view>
			<!-- 体重 -->
			<view class="userInfoItemModule">
				<!-- 左 -->
				<view class="ItemLeftBox">
					<image class="ItemLeftIcon" src="../../../static/overweight.png" mode=""></image>
					<view class="ItemLeftText">体重</view>
				</view>
				<!-- 右 -->
				<view class="ItemRightModule" @click="openWeightPicker">
					<view class="ItemRightText">{{userInfo.weight}}kg</view>
					<image class="ItemRightIcon" src="../../../static/toRight.png" mode=""></image>
				</view>
			</view>
		</view>

		<!-- 系统功能 -->
		<view class="systemModule">
			<view class="systemBox">系统功能</view>

			<!-- 当前食谱 -->
			<view class="userInfoItemModule" @click="goCurrentRecipe()">
				<!-- 左 -->
				<view class="ItemLeftBox ">
					<image class="ItemLeftIcon" src="../../../static/currentRecipe.png" mode=""></image>
					<view class="ItemLeftText">当前食谱</view>
				</view>
				<!-- 右 -->
				<view class="ItemRightModule">
					<image class="ItemRightIcon" src="../../../static/toRight.png" mode=""></image>
				</view>
			</view>

			<!-- 饮食周报 -->
			<view class="userInfoItemModule" @click="goDietReport()">
				<!-- 左 -->
				<view class="ItemLeftBox">
					<image class="ItemLeftIcon" src="../../../static/weeklyNewspaper.png" mode=""></image>
					<view class="ItemLeftText">饮食周报</view>
				</view>
				<!-- 右 -->
				<view class="ItemRightModule">
					<image class="ItemRightIcon" src="../../../static/toRight.png" mode=""></image>
				</view>
			</view>

			<!-- 我的饮食分享 -->
			<view class="userInfoItemModule" @click="goMyShared()">
				<!-- 左 -->
				<view class="ItemLeftBox">
					<image class="ItemLeftIcon" src="../../../static/food.png" mode=""></image>
					<view class="ItemLeftText">我的饮食分享</view>
				</view>
				<!-- 右 -->
				<view class="ItemRightModule">
					<image class="ItemRightIcon" src="../../../static/toRight.png" mode=""></image>
				</view>
			</view>

			<!-- 定制食谱记录 -->
			<view class="userInfoItemModule" @click="goCustomHistory()">
				<!-- 左 -->
				<view class="ItemLeftBox">
					<image class="ItemLeftIcon" src="../../../static/MinePost.png" mode=""></image>
					<view class="ItemLeftText">定制食谱记录</view>
				</view>
				<!-- 右 -->
				<view class="ItemRightModule">
					<image class="ItemRightIcon" src="../../../static/toRight.png" mode=""></image>
				</view>
			</view>


		</view>




		<!-- 身高选择器 -->
		<HeightWeightPicker :isOpen="isHeightPickerOpen" :selectedOption="String(userInfo.height)"
			:options="heightOptions" pickerTitle="选择身高" @confirm="onHeightPickerConfirm" @close="closeHeightPicker"
			@option-selected="updateSelectedHeight" />


		<!-- 日期选择器 -->
		<DatePicker :isOpen="isDatePickerOpen" :selectedDate="String(userInfo.birthday)" pickerTitle="选择出生年月"
			@confirm="onDatePickerConfirm" @close="closeDatePicker" />


		<!-- 体重选择器 -->
		<HeightWeightPicker :isOpen="isWeightPickerOpen" :selectedOption="String(userInfo.weight)"
			:options="weightOptions" pickerTitle="选择体重" @confirm="onWeightPickerConfirm" @close="closeWeightPicker"
			@option-selected="updateSelectedWeight" />



		<!-- 退出登录 -->
		<view class="loginOutButton" @click="loginOut()">退出登录</view>

		<view style="height: 100rpx;"></view>
	</view>


</template>

<script>
	import HeightWeightPicker from '@/components/Picker/Picker.vue';
	import DatePicker from '@/components/DatePicker/DatePicker.vue';
	import {
		updateUserGender,
		updateUserHeight,
		updateUserBirthday,
		updateUserWeight
	} from '../../../api/user.js'
	import {
		getUserSelectedByUserId
	} from '../../../api/recipe.js'

	export default {
		components: {
			HeightWeightPicker,
			DatePicker
		},
		data() {
			return {
				userInfo: {
					birthday:''
				}, //用户信息
				showPicker: false, // 是否显示性别选择器
				isHeightPickerOpen: false, //是否显示身高选择器
				isWeightPickerOpen: false, //是否显示体重选择器
				isDatePickerOpen: false, //是否显示出任日期选择器
				genderOptions: ['男', '女'], // 下拉框选项
				selectedGender: '请选择性别', // 当前选择

				heightOptions: Array.from({
					length: 100
				}, (_, i) => `${150 + i}`),
				weightOptions: Array.from({
					length: 100
				}, (_, i) => `${40 + i}`),
			}
		},

		onLoad() {

		},

		onHide() {
			this.userInfo = {}
		},

		onShow() {
			//获取userId
			var app = getApp().globalData
			this.userInfo = app.userInfo
			if (this.userInfo == null) {
				uni.showToast({
					icon: 'none',
					title: "账户异常,请重新登录"
				})
				uni.reLaunch({
					url: '/pages/start/login'
				})
			}
			console.log("用户信息", this.userInfo);
		},

		methods: {

			//性别修改
			showActionSheet() {
				//0男 1女
				var app = getApp().globalData
				uni.showActionSheet({
					itemList: this.genderOptions,
					success: (res) => {
						this.userInfo.gender = res.tapIndex;
						console.log("index", this.userInfo);
						uni.showLoading({
							title: "修改中"
						})
						updateUserGender(this.userInfo).then((res) => {
								console.log("修改性别成功", res);
								app.userInfo = this.userInfo
								uni.hideLoading()
								uni.showToast({
									icon: 'none',
									title: "修改成功"
								})
							})
							.catch((err) => {
								console.log("修改性别失败", err);
							})
					},
					fail: (res) => {
						console.log(res.errMsg);
					}
				});
			},


			//显示身高选择器
			openHeightPicker() {
				this.isHeightPickerOpen = true;
			},
			//关闭身高选择器
			closeHeightPicker() {
				this.isHeightPickerOpen = false;
			},
			//修改身高数据
			onHeightPickerConfirm(selectedHeight) {
				var app = getApp().globalData
				this.userInfo.height = selectedHeight;
				console.log("修改的身高数据", this.userInfo.height);
				this.isHeightPickerOpen = false;
				//修改后台身高数据
				console.log("待修改的userInfo", this.userInfo);
				uni.showLoading({
					title: "修改中"
				})
				updateUserHeight(this.userInfo).then((res) => {
						console.log("修改身高数据成功", res);
						app.userInfo = this.userInfo
						uni.hideLoading()
						uni.showToast({
							icon: 'none',
							title: "修改成功"
						})
					})
					.catch((err) => {
						console.log("修改身高数据失败", err);
					})
			},
			//更新身高数据
			updateSelectedHeight(option) {
				this.userInfo.height = option;
			},

			//显示出生日期选择器
			openDatePicker() {
				this.isDatePickerOpen = true;
			},
			//关闭出生日期选择器
			closeDatePicker() {
				this.isDatePickerOpen = false;
			},
			//修改出生日期
			onDatePickerConfirm(selectedDate) {
				var app = getApp().globalData
				this.userInfo.birthday = selectedDate;
				console.log("修改后的出生日期", this.userInfo);
				uni.showLoading({
					title: "修改中"
				})
				updateUserBirthday(this.userInfo).then((res) => {
						console.log("修改出生日期成功", res);
						app.userInfo = this.userInfo
						uni.hideLoading()
						uni.showToast({
							icon: 'none',
							title: "修改成功"
						})
					})
					.catch((err) => {
						console.log("修改出生日期失败", err);
					})


				this.closeDatePicker();
			},
			//打开体重选择器
			openWeightPicker() {
				this.isWeightPickerOpen = true;
			},
			//关闭体重选择器
			closeWeightPicker() {
				this.isWeightPickerOpen = false;
			},
			//更改体重数据
			onWeightPickerConfirm(selectedWeight) {
				var app = getApp().globalData
				this.userInfo.weight = selectedWeight;
				console.log("体重数据", this.userInfo);
				uni.showLoading({
					title: "修改中"
				})
				updateUserWeight(this.userInfo).then((res) => {
						console.log("修改体重成功", res);
						app.userInfo = this.userInfo
						uni.hideLoading()
						uni.showToast({
							icon: 'none',
							title: "修改成功"
						})
					})
					.catch((err) => {
						console.log("修改体重失败", err);
					})
				this.closeWeightPicker();
			},
			//更新页面体重数据
			updateSelectedWeight(option) {
				this.userInfo.weight = option;
			},

			//跳转到当前食谱
			goCurrentRecipe() {
				//判断用户是否存在选择且有效的食谱
				getUserSelectedByUserId(this.userInfo.userId).then((res) => {
					console.log("获取用户已选择食谱成功", res);
					if (res.data.code == 1006) { //用户没有选择食谱饮食计划
						uni.showToast({
							icon: 'error',
							title: "您当前还有选择饮食计划"
						})
					} else if (res.data.code == 1005) { //用户选择的食谱失效,弹出食谱反馈狂
						uni.showToast({
							icon: 'none',
							title: "您选择的食谱已失效"
						})
						//跳转到食谱反馈页面
						uni.navigateTo({
							url: `/pages/MealQainhome/my/feedback?recipeId=${res.data.data}`
						})
					} else {
						console.log("到这里了吗");
						const recipeId = res.data.data.recipeInfo.recipeId
						//跳转到当前已选择的食谱页
						uni.navigateTo({
							url: `/pages/MealQainhome/my/currentrecipe?recipeId=${recipeId}&num=2`
						})
					}
				}).catch((err) => {
					console.log("获取用户已选择食谱失败", err);
				})


			},

			//跳转到饮食周报
			goDietReport() {
				uni.navigateTo({
					url: '/pages/MealQainhome/my/dietreport'
				})
			},

			//跳转到我的饮食分享
			goMyShared() {
				uni.navigateTo({
					url: '/pages/MealQainhome/my/sharedrecpies'
				})
			},
			//跳转到定制食谱记录
			goCustomHistory() {
				uni.navigateTo({
					url: '/pages/MealQainhome/my/customrecords'
				})
			},
			//退出登录
			loginOut() {
				//清空全局变量中全部内容
				var app = getApp().globalData
				app.accountInfo = null
				app.userInfo = null
				app.userHadit = null
				app.customMeal = null
				app.personalAnswerInfo= {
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
				}
				app.shareFood = {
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
				
				uni.reLaunch({
					url:'/pages/start/login'
				})
				
			}
		}


	}
</script>

<style>
	page {
		width: 100%;
		height: 100%;
		overflow-x: hidden;
		overflow-y: scroll;
		-webkit-overflow-scrolling: touch;
	}

	/* 用户展示栏 */
	.userShowModule {
		/* border: 1px solid red; */
		width: 90%;
		display: flex;
		margin: 0 auto;
		padding-left: 30rpx;
		margin-top: 60rpx;
		font-size: 40rpx;
		letter-spacing: 5rpx;
	}

	.picker {
		padding: 10px;
		background-color: #f0f0f0;
		border: 1px solid #ccc;
		border-radius: 4px;
	}

	/* 用户名 */
	.userName {
		margin-top: 30rpx;
		/* border: 1px solid red; */
		width: 65%;
	}

	.userIcon {
		width: 180rpx;
		height: 180rpx;
		margin-top: -50rpx;
		margin-left: 30rpx;
	}

	/* 个人档案 */
	.userInfoModule {
		border: 1px solid red;
		width: 92%;
		height: 600rpx;
		margin: 0 auto;
		border: 2px solid #a6a6a6;
		border-radius: 25rpx;
		margin-top: 80rpx;
		background-color: white;
	}

	.userInfoTitle {
		/* border: 1px solid red; */
		margin-top: 20rpx;
		padding-left: 25rpx;
		font-size: 42rpx;
		letter-spacing: 8rpx;
		font-weight: 800;

	}

	/* 性别 */
	.userInfoItemModule {
		border-bottom: 2px solid #a6a6a6;
		padding-bottom: 10rpx;
		display: flex;
		justify-content: space-between;
		width: 90%;
		margin: 0 auto;
		margin-top: 15rpx;
	}

	/* 左项 */
	.ItemLeftBox {
		display: flex;
		margin-top: 30rpx;
	}

	.ItemLeftIcon {
		width: 55rpx;
		height: 55rpx;
	}

	.ItemLeftText {
		font-size: 35rpx;
		letter-spacing: 4rpx;
		padding-left: 20rpx;
		margin-top: 10rpx;
	}

	/* 右项 */
	.ItemRightModule {
		display: flex;
		margin-top: 15rpx;
	}

	.ItemRightIcon {
		width: 55rpx;
		height: 55rpx;
		margin-top: 18rpx;
	}

	.ItemRightText {
		font-size: 35rpx;
		margin-top: 20rpx;
	}

	/* 系统功能 */
	.systemModule {
		border: 1px solid red;
		width: 92%;
		height: 600rpx;
		margin: 0 auto;
		border: 2px solid #a6a6a6;
		border-radius: 25rpx;
		margin-top: 80rpx;
		background-color: white;
	}

	.systemBox {
		margin-top: 20rpx;
		padding-left: 25rpx;
		font-size: 42rpx;
		letter-spacing: 8rpx;
		font-weight: 800;
	}

	/* 退出登陆 */
	.loginOutButton {
		color: white;
		width: 68%;
		border-radius: 20rpx;
		height: 80rpx;
		letter-spacing: 4rpx;
		font-size: 35rpx;
		line-height: 80rpx;
		margin: 0 auto;
		background-color: #45312A;
		margin-top: 80rpx;
		text-align: center;
	}

	.body_zi {
		position: relative;
		top: 40rpx;
		margin-top: 50rpx;
		height: 100rpx;
		line-height: 100rpx;
		display: flex;
		justify-content: space-between;
		padding-left: 60rpx;
		padding-right: 60rpx;
		/* border: 1px solid rebeccapurple; */
	}

	.jiantou {
		width: 30rpx;
		height: 30rpx;
		/* border: 1px solid rebeccapurple; */
		margin-top: 35rpx;
		margin-left: 20rpx;
	}

	.nextStep {
		/* border: 1px solid red; */
		width: 65%;
		height: 75rpx;
		line-height: 75rpx;
		border-radius: 18rpx;
		color: white;
		background-color: #f77a0d;
		position: absolute;
		text-align: center;
		top: 85%;
		left: 20%;
		font-size: 34rpx;
		letter-spacing: 4rpx;
	}
</style>