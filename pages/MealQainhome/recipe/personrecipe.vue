<template>
	<view>
		<view class="imageLeft" @click="goRecipe()">
			<image class="icon" src="../../../static/toLeft.png" mode=""></image>
		</view>
		<!-- 问题框 -->
		<view class="questionBox">
			<view class="textBox">
				"嗨！👋 亲爱的朋友，我是你的个人营养助手！🌟

				我很高兴能为你制定一份个性化的七天健康食谱。在开始之前，我会给你准备一些简单有趣的选择题，希望能了解你的健康状况、饮食习惯、生活方式、健康目标和饮食偏好。这样，我就能为你量身定制最适合你的营养计划啦！🌸🍏

				无论是追求健康、增加能量还是改善生活质量，我都会尽力帮你实现。让我们一起为更健康的生活打造一个美味的开始吧！💪🥕

				加油哦！我们一起来创造一个更健康的明天！✨🍎"
			</view>
			<!-- 下一步 -->
			<view class="nextStep">
				<view class="nextText" @click="goAnswer()">让我们开始吧!</view>
			</view>
		</view>

	</view>
</template>

<script>
	export default {
		data() {
			return {

			}
		},

		onLoad() {

		},

		onShow() {

		},


		methods: {
			//开始答题页
			goAnswer(){
				uni.navigateTo({
					url:'/pages/MealQainhome/recipe/foodtest'
				})
			},
			
			//跳转食谱页
			goRecipe(){
				uni.reLaunch({
					url:'/pages/MealQainhome/recipe/recipe'
				})
			}

		}
	}
</script>

<style>
	page {
		width: 100%;
		height: 100%;
	}
	
	.imageLeft{
		position: fixed;
		top: 20rpx;
		left: 20rpx;
	}
	.icon{
		width: 60rpx;
		height: 60rpx;
	}

	uni-page-head .uni-page-head__title {
		font-size: 45rpx !important;
		line-height: 80rpx !important;
		letter-spacing: 4rpx;
	}


	/* 问题框 */
	.questionBox {
		position: absolute;
		height: 1000rpx;
		top: 43%;
		left: 50%;
		transform: translate(-50%, -45%);
		/* border: 1px solid red; */
		background-color: white;
		width: 80%;
		border-radius: 30rpx;
		box-shadow: 0rpx 3px 6px #c1c1c1;


	}

	.textBox {
		/* border: 1px solid red; */
		width: 85%;
		letter-spacing: 4rpx;
		padding: 30rpx;
		margin: 0 auto;
		font-size: 36rpx;
		margin-top: 30rpx;
	}

	/* 下一步 */
	.nextStep {
		/* border: 1px solid red; */
		width: 65%;
		height: 75rpx;
		line-height: 75rpx;
		border-radius: 18rpx;
		display: flex;
		justify-content: space-evenly;
		background-color: #f77a0d;
		position: absolute;
		top: 87%;
		left: 20%;

	}

	.nextText {
		color: white;
		font-size: 34rpx;
		letter-spacing: 4rpx;
		text-align: center;
	}
</style>