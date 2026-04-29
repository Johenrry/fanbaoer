<template>
	<view>
		<!-- 问题框 -->
		<view class="questionBox">
			<view class="title">食谱反馈</view>
			<view class="textBox">
				嗨咪，小主人！

				哇哦，听说你上周用了我们提供的超级棒食谱！小饭团真的好兴奋，想知道你的感受和反馈呢！😊✨

				来！说说你的使用心得：

				超级可爱：那份食谱是不是可爱极了？小饭团真的超激动，看看它是否让你的生活更有趣！🎉🍱

				小饭团变魔术啦：一周的试试，有没有感受到身体的巨大变化？是不是觉得自己焕然一新呢？🌟🌱

				方便度超高：准备和执行的过程中，是不是觉得特别方便又愉快？小饭团可是倾注了心血，希望你感受到啦！🛒👩‍🍳

				有啥建议没？：如果有任何想法或建议，记得告诉小饭团哦！它会竭尽全力做得更好！💪🌟

				来个可爱的小星星⭐
			</view>
			<view class="writeStarBox">
				来给以下方面打打分（1-5星）：
			</view>
			<view class="writeStart">
				 <view>食谱满意度</view>
				<uni-rate class="start" v-model="rateValue" @change="onChange" />
			</view>
			<!-- 下一步 -->
			<view class="nextStep" @click="goAnswer()">
				<view class="nextText">确定</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {updateUserSelectedRecipe,markRecipe} from '../../../api/selectedRecipe.js'
	export default {
		data() {
			return {
				rateValue: 0,
				recipeId:0
			}
		},
		
		onLoad(option) {
			console.log("食谱id",option.recipeId);
			this.recipeId = option.recipeId
		},
		
		methods: {
			onChange(e) {
				console.log("e",this.rateValue);
			},
			//点击确定
			goAnswer(){
				//判断用户是否评分
				uni.showLoading({
					title:"分数提交中"
				})
				if(this.rateValue<=0){
					uni.showToast({
						icon:'none',
						title:"您还未评分"
					})
				}else{
					//修改 用户 的定制食谱记录
					var app = getApp().globalData
					if(app.userInfo == null){
						uni.showToast({
							icon:'none',
							title:"账户异常,请重新登录"
						})
					}else{
						markRecipe(app.userInfo.userId,this.recipeId, Number(this.rateValue)).then((res)=>{
							console.log("打分成功",res);
							uni.hideLoading()
							uni.showToast({
								icon:'none',
								title:"分数提交成功"
							})
							//打分成功,跳转请求页
							uni.reLaunch({
								url:'/pages/MealQainhome/my/customagain'
							})
						})
						.catch((err)=>{
							console.log("打分失败",err);
						})
					}
					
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
		height: 1130rpx;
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

	.writeStarBox {
		width: 85%;
		margin: 0 auto;
		font-size: 30rpx;
	}

	.writeStart {
		width: 85%;
		margin: 0 auto;
		font-size: 30rpx;
		margin-top: 15rpx;
		display: flex;
	}
	.start{
		margin-left: 20rpx;
		margin-top: -5rpx;
	}

	/* 下一步 */
	.nextStep {
		/* border: 1px solid red; */
		width: 70%;
		height: 75rpx;
		line-height: 75rpx;
		border-radius: 18rpx;
		display: flex;
		justify-content: space-evenly;
		background-color: #45312A;
		position: absolute;
		top: 90%;
		left: 15%;

	}

	
	.nextText {
		color: white;
		font-size: 34rpx;
		letter-spacing: 4rpx;
		text-align: center;
	}
</style>