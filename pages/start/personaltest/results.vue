<template>
	<view>
		<!-- 表头 -->
		<view class="topModule">
			<!-- 标题 -->
			<view class="topTitle">
				<view class="titleOne">你的</view>
				<view class="titleTwo">测评结果</view>
				<view class="titleThree">已经生成!</view>
			</view>
			<!-- 照片 -->
			<view class="topImageModule">
				<image class="topImage" src="../../../static/result.png"></image>
			</view>
		</view>

		<!-- 健康数据 -->
		<view class="healthModule">
			<!-- 第一行 -->
			<view class="healthOneLine">
				<view class="IconModule">
					<image class="IconImg" src="../../../static/MBI.png" mode=""></image>
				</view>
				<view class="BMIText">
					健康数据:BMI={{BMIInfo.BMI}}
				</view>
			</view>
			<!-- 第二行 -->
			<view class="healthTwoLine">
				<view class="orImageBox">
					<image class="orImg" src="../../../static/health.png"
						:style="{ display: orStyle === 2 ?'block':'none'}"></image>	
					<image class="orImg" src="../../../static/thin.png"
						:style="{ display: orStyle === 1 ?'block':'none'}"></image>
					<image class="orImg" src="../../../static/overweight.png"
						:style="{ display: orStyle === 3 ?'block':'none'}"></image>
					<image class="orImg" src="../../../static/fat.png"
						:style="{ display: orStyle === 4 ?'block':'none'}"></image>
				</view>
				<view class="BMIResultText">你的体重相对于你的身高是
					<view :style="{color:fontColor}">
						{{BMIInfo.healthStatus}}
					</view>
					的
				</view>
			</view>
			<!-- 第三行 -->
			<view class="healthThreeLine">
				<view class="tallAndWeight">
					对于你的身高适合你的体重范围为{{BMIInfo.suitableForWeightRange}}
				</view>
			</view>
			<!-- 第四行 -->
			<view class="healthFourLine">
				小提示:身体质量指数(BMI)是国际上常用的衡量人体肥胖程度以及是否健康的标准之一
			</view>
			<view style="height: 30rpx;"></view>
		</view>
		<!-- 运动建议 -->
		<view class="TipModule">
			<!-- 第一行 -->
			<view class="TipOneLine">
				<view class="TipIconBox">
					<image class="TipIcon" src="../../../static/sportAdvice.png" mode=""></image>
				</view>
				<view class="TipTitle">运动建议</view>
			</view>
			<!-- 第二行 -->
			<view class="TipTwoLine">
				根据你每日运动量我们为你提供了一些建议,供你参考
			</view>
			<!-- 第三行 -->
			<view class="TipThreeLine">
				<view class="TipItemBox" v-for="(item,index) in exerciseAdvice">
					<view class="TipItem">● {{item.suggestionContent}}</view>
				</view>
			</view>
			<view style="height: 40rpx;"></view>
		</view>



		<!-- 饮食建议 -->
		<view class="TipModule">
			<!-- 第一行 -->
			<view class="TipOneLine">
				<view class="TipIconBox">
					<image class="TipIcon" src="../../../static/eatingAdvice.png" mode=""></image>
				</view>
				<view class="TipTitle">饮食建议</view>
			</view>
			<!-- 第二行 -->
			<view class="TipTwoLine">
				根据你饮食习惯我们为你提供了一些建议,供你参考
			</view>
			<!-- 第三行 -->
			<view class="TipThreeLine">
				<view class="TipItemBox" v-for="(item,index) in dietaryAdvice">
					<view class="TipItem">● {{item.suggestionContent}}</view>
				</view>
			</view>
			<view style="height: 40rpx;"></view>
		</view>

		<!-- 健康目标达成策略 -->
		<view class="TipModule">
			<!-- 第一行 -->
			<view class="TipOneLine">
				<view class="TipIconBox">
					<image class="TipIcon" src="../../../static/target.png" mode=""></image>
				</view>
				<view class="TipTitle">健康目标达成策略</view>
			</view>
			<!-- 第二行 -->
			<view class="TipTwoLine">
				根据你想要达成的健康目标,为你贴心制定了以下策略,供你参考
			</view>
			<!-- 第三行 -->
			<view class="TipThreeLine">
				<view class="TipItemBox" v-for="(item,index) in healthGoal">
					<view class="TipItem">● {{item.suggestionContent}}</view>
				</view>
			</view>
			<view style="height: 40rpx;"></view>
		</view>

		<!-- 按钮 -->
		<view class="startTravelButton" @click="goSheet()">
			<view class="TravelIconBox">
				<image class="TravelIcon" src="../../../static/celebrate.png" mode=""></image>
			</view>
			<view class="buttonText">开启健康饮食之旅</view>
		</view>

		<view style="height: 40rpx;"></view>
	</view>
</template>

<script>
	import {
		personalTopicResult
	} from '../../../api/answerpage';
	export default {
		data() {
			return {
				resultList: [], //测评结果
				BMIInfo: [], //BMI
				orStyle: 0, //1.偏瘦 2.健康 3超重 4肥胖
				dietaryAdvice: [], //饮食建议
				exerciseAdvice: [], //运动建议
				healthGoal: [] ,//健康目标
				fontColor:'black'
			}
		},

		onLoad() {
			var app = getApp().globalData
			//获取用户个人测评答案,调用接口,生成测评结果
			console.log("测评结果", app.personalAnswerInfo);
			if (app.personalAnswerInfo.accountId == 0) {
				uni.showToast({
					icon: 'none',
					title: "请重新登录"
				})
				uni.reLaunch({
					url: '/pages/start/login'
				})
			} else {
				this.getResult(app.personalAnswerInfo)
			}

		},

		onShow() {

		},
		methods: {
			//获取测评结果
			getResult(info) {
				personalTopicResult(info).then((res) => {
						console.log("获取测评结果成功", res);
						this.BMIInfo = res.data.data.BMIInfo
						this.dietaryAdvice = res.data.data.dietaryAdvice
						this.exerciseAdvice = res.data.data.exerciseAdvice
						this.healthGoal = res.data.data.healthGoal
						if (res.data.data.BMIInfo.healthStatus == "偏瘦") {
							this.orStyle = 1,
							this.fontColor = '#13a5a7'
						} else if (res.data.data.BMIInfo.healthStatus == "健康") {
							this.orStyle = 2
							this.fontColor = '#1afa29'
						} else if (res.data.data.BMIInfo.healthStatus == "超重") {
							this.orStyle = 3
							this.fontColor = '#f64e54'
						} else if (res.data.data.BMIInfo.healthStatus == "肥胖") {
							this.orStyle = 4
							this.fontColor = '#ff7d59'
						}
					})
					.catch((err) => {
						console.log("获取测评结果失败", err);
					})
			},
			//跳转 台账页面
			goSheet() {
				//清空 用户个人测评信息
				app.userHadit = app.personalAnswerInfo.userHadit
				app.personalAnswerInfo = null;
				//重新 调取用户+账户信息
					uni.switchTab({
						url: '../../MealQainhome/ditsheet/dietsheet'
					})
			}
		}

	}
</script>

<style>
	page {
		width: 100%;
		overflow-x: hidden;
		overflow-y: scroll;
		-webkit-overflow-scrolling: touch;
		height: 100vh;
	}

	/* 表头 */
	.topModule {
		width: 90%;
		margin: 0 auto;
		margin-top: 20rpx;
		justify-content: space-around;
		/* border: 1px solid red; */
		display: flex;

	}

	/* 标题 */
	.topTitle {
		display: flex;
		letter-spacing: 4rpx;
		/* border: 1px solid red; */
		margin-top: 60rpx;
		margin-left: 20rpx;
		font-size: 40rpx;
	}

	.titleOne {}

	.titleTwo {
		font-size: 48rpx;
		color: #f79d0d;
		margin-top: -15rpx;
	}

	.titleThree {}

	/* 照片 */
	.topImageModule {
		/* border: 1px solid red; */
		margin-left: 20rpx;
	}

	.topImage {
		width: 180rpx;
		height: 180rpx;
	}

	/* 健康数据 */
	.healthModule {
		border: 1px solid #646464;
		width: 90%;
		margin: 0 auto;
		margin-top: 25rpx;
		box-shadow: 0rpx 3px 6px #b6b6b6;
		background-color: white;
		border-radius: 28rpx;
	}

	/* 健康数据:第一行 */
	.healthOneLine {
		display: flex;
	}

	.IconModule {
		margin-top: 10rpx;
		margin-left: 15rpx;
	}

	.IconImg {
		width: 80rpx;
		height: 80rpx;
	}

	.BMIText {
		letter-spacing: 8rpx;
		margin-top: 25rpx;
		margin-left: 10rpx;
		font-size: 35rpx;
	}

	/* 健康数据:第二行 */
	.healthTwoLine {
		display: flex;
		/* border: 1px solid red; */
		width: 90%;
		margin: 0 auto;
		margin-top: 25rpx;
	}

	.orImageBox {}

	.orImg {
		width: 70rpx;
		height: 70rpx;
	}

	.BMIResultText {
		margin-left: 20rpx;
		letter-spacing: 4rpx;
		margin-top: 12rpx;
		display: flex;
	}

	/* 健康数据:第三行 */
	.healthThreeLine {
		/* border: 1px solid red; */
		width: 90%;
		margin: 0 auto;
		letter-spacing: 4rpx;
		margin-top: 20rpx;
	}

	.tallAndWeight {
		/* border: 1px solid red; */
	}

	/* 健康数据:第四行 */
	.healthFourLine {
		width: 90%;
		letter-spacing: 4rpx;
		font-size: 20rpx;
		color: gray;
		margin: 0 auto;
		margin-top: 20rpx;
	}

	/* 三小项样式 */
	.TipModule {
		border: 1px solid #646464;
		width: 90%;
		margin: 0 auto;
		margin-top: 55rpx;
		box-shadow: 0rpx 3px 6px #b6b6b6;
		background-color: white;
		border-radius: 28rpx;
	}

	/* 第一行 */
	.TipOneLine {
		display: flex;
	}

	.TipIconBox {
		margin-top: 10rpx;
		margin-left: 15rpx;
	}

	.TipIcon {
		width: 80rpx;
		height: 80rpx;
	}

	.TipTitle {
		letter-spacing: 8rpx;
		margin-top: 28rpx;
		margin-left: 10rpx;
		font-size: 35rpx;
	}

	/* 第二行 */
	.TipTwoLine {
		width: 94%;
		margin: 0 auto;
		padding: 10rpx;
		font-size: 26rpx;
		letter-spacing: 4rpx;
		color: gray;

	}

	/* 第三行 */
	.TipThreeLine {
		/* border: 1px solid red; */
		width: 90%;
		margin: 0 auto;
		margin-top: 10rpx;
	}

	.TipItemBox {
		margin-top: 10rpx;
	}

	.TipItem {
		font-size: 28rpx;
		letter-spacing: 4rpx;
	}

	/* 按钮 */
	.startTravelButton {
		width: 80%;
		margin: 0 auto;
		display: flex;
		background-color: white;
		margin-top: 50rpx;
		height: 90rpx;
		justify-content: space-between;
		border: 1px solid gray;
		border-radius: 25rpx;
	}

	.TravelIconBox {
		margin-left: 35rpx;
		margin-top: 5rpx;
	}

	.TravelIcon {
		width: 85rpx;
		height: 85rpx;

	}

	.buttonText {
		width: 70%;
		/* border: 1px solid red; */
		margin-top: 25rpx;
		letter-spacing: 4rpx;
		font-size: 35rpx;
	}
</style>