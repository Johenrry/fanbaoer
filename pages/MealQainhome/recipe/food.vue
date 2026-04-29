<template>
	<view>
		<!-- 食物简介 -->
		<view class="foodIntroModule">
			<view class="foodIntroLeftBox">
				<view class="foodIntroLeftTop">
					<view class="introBorder"></view>
					<view class="introFoodName">{{foodInfo.foodName}}</view>
				</view>
				<view class="foodIntroNumBox">
					<view class="FoodIntroNum">{{foodInfo.foodCalories}}</view>
					<view class="FoodIntroUnit">千卡/100克</view>
				</view>
			</view>
			<view class="foofIntroImagebBox">
				<image class="foodIntroImg" :src="foodInfo.foodImage" mode=""></image>
			</view>
		</view>

		<!-- 营养小助手建议 -->
		<view class="adviceBox">
			<!-- 标题 -->
			<view class="adviceTitleBox">
				<view class="adviceTitleBorder"></view>
				<view class="adviceTitleTText">营养小助手建议</view>
			</view>
			<!-- 建议内容 -->
			<view class="adviceContent">
				你知道吗，红薯可是超级健康的小食材呢！✨

				🌟 红薯里的营养小秘密：

				膳食纤维：帮助消化，让你的小肚肚舒舒服服~

				维生素A：让你的眼睛亮晶晶，像星星一样闪闪发光！

				维生素C：提高免疫力，帮你赶走小感冒！

				钾：有助于保持心脏健康，让你每天都心情棒棒哒！

				🍠 吃红薯的小建议：

				早餐或下午茶的好选择：红薯煮着吃、蒸着吃或者烤着吃，都是美味又营养的选择哦！

				适量食用：虽然红薯很健康，但每次吃一小份就好，不要贪吃哦~

				搭配其他食物：红薯可以搭配蔬菜、水果或者酸奶，营养更均衡！

				健康零食：比起吃糖果和薯片，红薯可是更健康的零食呢！

				所以，小可爱，记得多吃红薯，让自己变得更健康、更可爱吧！🍠💕
			</view>
		</view>

		<!-- 营养成分 -->
		<view class="healthElementBox">
			<!-- 题目 -->
			<view class="healthEleTitle">
				<view class="healthBorder"></view>
				<view class="healthTxt">营养成分</view>
			</view>
			<view class="healthBorderBox">
				<uni-table border stripe emptyText="暂无更多数据">
					<!-- 表头行 -->
					<uni-tr>
						<uni-th align="center">营养元素</uni-th>
						<uni-th align="center">含量</uni-th>
					</uni-tr>
					<!-- 表格数据行 -->
					<uni-tr v-for="(item, key) in foodInfo.foodVitamins.innerMap" :key="key">
						<uni-td align="center">{{ key }}</uni-td>
						<uni-td align="center">{{ item }}克</uni-td>
					</uni-tr>
				</uni-table>
			</view>
			<view style="height: 60rpx;"></view>
		</view>

		<view style="height: 200rpx;"></view>
	</view>
</template>

<script>
	import { selectByFoodId } from '../../../api/food.js';
	export default {
		data() {
			return {
				foodId: '', // 食材id
				foodInfo: { // 初始化为一个空对象，防止未定义错误
					foodVitamins: {
						innerMap: {}
					}
				}
			};
		},
		onLoad(option) {
			if (option.num == 1) {
				console.log("食物id", option.foodId);
				this.foodId = option.foodId;
				this.getFoodInfoByFoodId();
			}
		},
		methods: {
			// 根据 foodId 获取食物信息
			getFoodInfoByFoodId() {
				selectByFoodId(this.foodId)
					.then((res) => {
						console.log("食物信息获取成功", res);
						this.foodInfo = res.data.data;
					})
					.catch((err) => {
						console.log("食物信息获取失败", err);
					});
			}
		}
	};
</script>

<style lang="scss">
	page {
		width: 100%;
		overflow-x: hidden;
		overflow-y: scroll;
		-webkit-overflow-scrolling: touch;
		height: 100vh;
	}

	/* 食物简介 */
	.foodIntroModule {
		background-color: white;
		border-bottom: 2px solid #939393;
		display: flex;
		justify-content: space-between;
	}

	.foodIntroLeftBox {
		width: 60%;
		padding: 20rpx 20rpx 20rpx 25rpx;
		margin-top: 20rpx;
		/* border: 1px solid red; */
	}

	.foodIntroLeftTop {
		/* border: 1px solid red; */
		display: flex;
	}

	.introBorder {
		border: 2px solid #89ED18;
	}

	.introFoodName {
		font-size: 48rpx;
		letter-spacing: 4rpx;
		margin-left: 10rpx;
	}

	.foodIntroNumBox {
		display: flex;
		margin-top: 20rpx;
	}

	.FoodIntroNum {
		font-size: 50rpx;
		color: #FDBD42;
		font-weight: 800;
	}

	.FoodIntroUnit {
		margin-top: 12rpx;
		margin-left: 12rpx;
		letter-spacing: 8rpx;
	}

	.foofIntroImagebBox {
		width: 30%;
		/* border: 1px solid red; */
	}

	.foodIntroImg {
		width: 200rpx;
		height: 200rpx;
		margin-top: 5rpx;
		margin-right: 20rpx;
	}

	/* 营养小助手建议 */
	.adviceBox {
		margin-top: 30rpx;
		background-color: white;
		border-bottom: 2px solid #939393;
		border-top: 2px solid #939393;
	}

	/* 标题 */
	.adviceTitleBox {
		/* border: 1px solid red; */
		font-size: 40rpx;
		display: flex;
		letter-spacing: 4rpx;
		width: 60%;
		padding: 20rpx 20rpx 20rpx 25rpx;
		margin-top: 20rpx;
	}

	.adviceTitleBorder {
		border: 2px solid #E33A37;
	}

	.adviceTitleTText {
		font-size: 48rpx;
		letter-spacing: 4rpx;
		margin-left: 10rpx;
	}

	/* 建议内容 */
	.adviceContent {
		/* border: 1px solid red; */
		padding: 5rpx 20rpx 50rpx 20rpx;
		width: 90%;
		margin: 0 auto;
		letter-spacing: 4rpx;
	}

	/* 营养成分 */
	.healthElementBox {
		border-bottom: 2px solid #939393;
		border-top: 2px solid #939393;
		margin-top: 40rpx;
		background-color: white;
	}

	/* 题目 */
	.healthEleTitle {
		font-size: 40rpx;
		display: flex;
		letter-spacing: 4rpx;
		width: 60%;
		padding: 20rpx 20rpx 20rpx 25rpx;
		margin-top: 20rpx;
	}

	.healthBorder {
		border: 2px solid #539EB7;
	}

	.healthTxt {
		font-size: 48rpx;
		letter-spacing: 4rpx;
		margin-left: 10rpx;
	}

	.healthBorderBox {
		width: 90%;
		margin: 0 auto;
	}
</style>
