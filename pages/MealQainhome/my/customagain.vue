<template>
	<view>
		<!-- 问题框 -->
		<view class="questionBox">
			<view class="title">小请求</view>
			<view class="textBox">
				哇哦，小主人，你真是太棒了！小饭团看到你的回复，简直开心到不行！😊💖🍱

				再来一份！再来一份！再来一份！

				小饭团真的超级兴奋！马上就为你准备一份全新的、个性化的一周食谱！它会考虑你的口味和健康需求，让你的每一餐都充满惊喜和满足！🍱🎉

				小饭团期待与你再次见面！

				它已经准备好了，所以只需稍等片刻，新的食谱就会出炉！不过如果你有任何特别的要求或偏好，一定要告诉小饭团哦！它会尽力满足你的需求！😊💖

				小饭团在这里等着你的再次启动命令！🚀💫
			</view>
			<!-- 下一步 -->
			<view class="buttonBox">
				<view class="noButton" @click="No()">
					不需要
				</view>
				<view class="yesButton" @click="yes()">
					需要
				</view>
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
		methods: {
			//需要
			yes(){
				//跳转答题页
				uni.reLaunch({
					url:'/pages/MealQainhome/recipe/personrecipe'
				})
			},
			//不需要
			No(){
				//跳转食谱页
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

	uni-page-head .uni-page-head__title {
		font-size: 45rpx !important;
		line-height: 80rpx !important;
		letter-spacing: 4rpx;
	}


	/* 问题框 */
	.questionBox {
		position: absolute;
		height: 920rpx;
		top: 46%;
		left: 50%;
		transform: translate(-50%, -45%);
		/* border: 1px solid red; */
		background-color: white;
		width: 80%;
		border-radius: 30rpx;
		border: 2px solid #797979;


	}

	.title {
		/* border: 1px solid red; */
		text-align: center;
		font-weight: 600;
		letter-spacing: 8rpx;
		font-size: 36rpx;
		padding: 30rpx 20rpx 0rpx 20rpx;
	}

	.textBox {
		/* border: 1px solid red; */
		width: 85%;
		letter-spacing: 8rpx;
		padding: 30rpx;
		margin: 0 auto;
		font-size: 30rpx;
	}



	.buttonBox {
		width: 90%;
		height: 75rpx;
		border-radius: 18rpx;
		display: flex;
		margin: 0 auto;
		margin-top: 30rpx;
		justify-content: space-around;
	}

	.noButton {
		color: white;
		width: 30%;
		padding: 20rpx;
		text-align: center;
		background-color: #45312A;
		border-radius: 15rpx;
	}

	.yesButton {
	color: white;
	width: 30%;
	padding: 20rpx;
	text-align: center;
	background-color: #45312A;
	border-radius: 15rpx;
	}
</style>