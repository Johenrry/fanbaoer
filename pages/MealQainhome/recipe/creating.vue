<template>
	<view>
		<!-- 问题框 -->
		<view class="questionBox">
			<view class="textBox">
				"耶！🎉 你已经完成所有的问题啦！✨

				谢谢你耐心地回答这些问题，你真的太棒了！💪😊 你的努力一定会有回报的，我们正在为你生成专属的健康食谱！🍎🥗

				请稍等片刻，小饭团🍙马上就会给你带来最适合你的营养计划！🌟

				记得保持微笑哦~😊✨ 你的健康之旅即将开启！🌈🍀"
			</view>
			<!-- 下一步 -->
			<view class="nextStep" @click="goAnswer()">
				<view class="nextText" >揭幕定制食谱!</view>
			</view>
		</view>

	</view>
</template>

<script>
	import {customRecipe} from '../../../api/recipe.js'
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
			//生成食谱
			goAnswer() {
				console.log("生成");
				uni.showLoading({
					title: "生成中"
				})
				//调用接口 生成 接口
				var app = getApp().globalData
				if (app.customMeal == null) {
					uni.showToast({
						icon: 'none',
						title: "网络异常,请重新生成"
					})
					uni.reLaunch({
						url: '/pages/MealQainhome/recipe/recipe'
					})
				} else {
					customRecipe(app.customMeal).then((res) => {
						console.log("定制菜谱生成成功=>", res);
						uni.reLaunch({
							url:`/pages/MealQainhome/recipe/customrecipe?recipeId=${res.data.data.reipeInfo.recipeId}&num=2`
						})
						uni.hideLoading()
					}).catch((err) => {
						console.log("定制化菜谱生成失败=>", err);
						uni.showToast({
							icon: 'none',
							title: "网络异常,请重新生成"
						})
						uni.reLaunch({
							url: '/pages/MealQainhome/recipe/recipe'
						})
					})
				}
			}

		}
	}
</script>

<style>
	page {
		width: 100%;
		height: 100%;
	}

	uni-page-head .uni-page-head__title {
		font-size: 45rpx !important;
		line-height: 80rpx !important;
		letter-spacing: 4rpx;
	}


	/* 问题框 */
	.questionBox {
		position: absolute;
		height: 780rpx;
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
		letter-spacing: 8rpx;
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
		top: 84%;
		left: 20%;

	}

	.nextText {
		color: white;
		font-size: 34rpx;
		letter-spacing: 4rpx;
		text-align: center;
	}
</style>