<template>
	<view>
		<!-- 照片墙 -->
		<view class="imageWall">
			<image class="recipeShareImage" :src="recipeSharingInfo.recipeSharingImage" >
			</image>
		</view>
		<!-- 返回 -->
		<view class="backBox" @click="goBackRecipe()">
			<image class="backIcon" src="../../../static/toLeft.png" mode=""></image>
		</view>
		<!-- 头部盒子 -->
		<view class="topModule">
			<view class="shareTitle">{{recipeSharingInfo.recipeSharingTitle}}</view>
			<view class="nickname">{{recipeSharingInfo.user.nickname}}</view>
		</view>
		<!-- 中部盒子 -->
		<view class="nutrientAloriesModule">
			<!-- 中上 -->
			<view class="middleTopModule">
				<view class=" middleTopBox">
					<image class="middleImage" src="../../../static/NutrientsAalories.png" mode=""></image>
					<view class="middleText">
						营养和热量
					</view>
				</view>
			</view>
			<!-- 中下 -->
			<view class="middleUnderModule">
				<!-- 蛋白质+脂肪+碳水化合物 -->
				<view class="middleUnderBox">
					<!-- 蛋白质 -->
					<view class="proteinBox">
						<view class="proteinBorder"></view>
						<view class="proteinText">蛋白质</view>
						<view class="proteinG">{{recipeSharingInfo.includeProtein}}克</view>
					</view>
					<!-- 脂肪 -->
					<view class="fatBox">
						<view class="fatBorder"></view>
						<view class="fatText">脂肪</view>
						<view class="fatG">{{recipeSharingInfo.includeFat}}克</view>
					</view>
					<!-- 碳水化合物 -->
					<view class="carbsBox">
						<view class="carbsBorder"></view>
						<view class="carbsText">碳水化合物</view>
						<view class="carbsG">{{recipeSharingInfo.includeCarbs}}克</view>
					</view>
				</view>
				<!-- 卡路里 -->
				<view class="calorieBox">
					<view class="calorieNum">{{recipeSharingInfo.includeCalorie}}</view>
					<view class="calorieText">千卡</view>
				</view>
			</view>
		</view>
		<!-- 包含食材 -->
		<view class="includeFoodBox">
			<!-- 头部 -->
			<view class="includeFoodTopBox">
				<image class="includeFoodIcon" src="../../../static/vegetable.png" mode=""></image>
				<view class="includeFoodText">包含食材</view>
			</view>
			<!-- 食材项 -->
			<view class="foodItemBox" v-for="(item,index) in recipeSharingInfo.recipeSharingFoods " @click="goFoodDetail(item.food.foodId)">
				<view class="foodItemLeftBox">
					<image class="foodImage" src="https://pic.imgdb.cn/item/666bcfa2d9c307b7e952e0cf.jpg" mode="">
					</image>
					<view class="foodInfoBox">
						<view class="foodName">{{item.food.foodName}}</view>
						<view class="foodNum">{{item.foodGrams}}克</view>
					</view>
				</view>
				<view class="foodCalorieBox">
					<view class="foodCalorieNum">{{item.foodGrams*item.food.foodCalories/1000}}千卡</view>
					<image class="foodGoDetailImg" src="../../../static/toRight.png" mode=""></image>
				</view>
			</view>
		</view>
		<view style="height: 100rpx;"></view>
	</view>
</template>

<script>
	import {selectByRecipeSharingId} from '../../../api/recipeSharing.js'
	export default {
		data() {
			return {
				recipeSharingId:'',//recipeSharingId
				recipeSharingInfo:{
					recipeSharingFoods:[],
					user:{}
				} // 饮食分享信息
			}
		},

		onLoad(option) {
			console.log("recipeSharingId", option.recipeSharingId);
			this.recipeSharingId =  option.recipeSharingId
			//根据id获取饮食分享信息
			this.getRecipeSharingInfo()
		},

		methods: {
			//根据recipeSharingId获取饮食分享信息
			getRecipeSharingInfo(){
				selectByRecipeSharingId(this.recipeSharingId).then((res)=>{
					console.log("饮食分享获取成功",res);
					this.recipeSharingInfo = res.data.data
				})
				.catch((err)=>{
					console.log("饮食分享获取失败",err);
				})
			},
			
			//跳转到食材详情页
			goFoodDetail(foodId){
				console.log("食材id",foodId);
				uni.navigateTo({
					url:`/pages/MealQainhome/recipe/food?foodId=${foodId}&num=1`
				})
			},
			
			//返回社区页
			goBackRecipe(){
				uni.reLaunch({
					url:'/pages/MealQainhome/community/community'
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
	
	/* 照片墙 */
	.imageWall {
		
	}

	.recipeShareImage {
		width: 100%;
		height: 25vh;
	}

	/* 返回 */
	.backBox {
		/* border: 1px solid red; */
		padding: 20rpx 20rpx 20rpx 10rpx;
	}

	.backIcon {
		position: fixed;
		top: 20rpx;
		width: 80rpx;
		height: 80rpx;
	}

	/* 头部盒子 */
	.topModule {
		border: 2px solid #797979;
		background-color: white;
		width: 85%;
		padding: 20rpx;
		border-radius: 15rpx;
		margin: 0 auto;
		margin-top: 10rpx;
		
	}

	.shareTitle {
		font-size: 32rpx;
		letter-spacing: 4rpx;
	}

	.nickname {
		text-align: right;
		margin-top: 20rpx;
		letter-spacing: 4rpx;
	}

	/* 中部盒子 */
	.nutrientAloriesModule {
		border: 2px solid #797979;
		background-color: white;
		border-radius: 15rpx;
		width: 85%;
		padding: 20rpx;
		margin: 0 auto;
		margin-top: 30rpx;
	}

	/* 中上 */
	.middleTopModule {
		/* border: 1px solid red; */
	}

	.middleTopBox {
		display: flex;
	}

	.middleImage {
		width: 80rpx;
		height: 80rpx;
		margin-top: -10rpx;
	}

	.middleText {
		margin-left: 20rpx;
		font-size: 36rpx;
		letter-spacing: 4rpx;
		margin-top: 15rpx;
	}

	/* 中下 */
	.middleUnderModule {
		/* border: 1px solid red; */
		display: flex;
	}

	/* 蛋白质+脂肪+碳水化合物 */
	.middleUnderBox {
		padding: 20rpx;
		width: 72%;
		/* border: 1px solid red; */
	}

	/* 蛋白质 */
	.proteinBox {
		display: flex;
		font-size: 32rpx;
		letter-spacing: 4rpx;
	}

	.proteinBorder {
		border-left: 2px solid #FE34EE;
	}

	.proteinText {
		margin-left: 20rpx;
	}

	.proteinG {
		margin-left: 120rpx;
		color: #A9A0A0;
	}

	/* 脂肪 */
	.fatBox {
		display: flex;
		margin-top: 20rpx;
		font-size: 32rpx;
		letter-spacing: 4rpx;
	}

	.fatBorder {
		border-left: 2px solid #8AE1D6;
	}

	.fatText {
		margin-left: 20rpx;
	}

	.fatG {
		margin-left: 150rpx;
		color: #A9A0A0;
	}

	/* 碳水化合物 */
	.carbsBox {
		display: flex;
		margin-top: 20rpx;
		font-size: 32rpx;
		letter-spacing: 4rpx;
	}

	.carbsBorder {
			border-left: 2px solid #7E46E4;
	}

	.carbsText {
		margin-left: 20rpx;
		/* border: 1px solid red; */
	}

	.carbsG {
		/* margin-left: 120rpx; */
		color: #A9A0A0;
		margin-left: 50rpx;
	}

	/* 卡路里 */
	.calorieBox {
		width: 20%;
		text-align: center;
		/* border: 1px solid red; */
	}

	.calorieNum {
		font-size: 38rpx;
		letter-spacing: 4rpx;
		font-weight: 600;
		margin-top: 50rpx;
	}

	.calorieText {
		margin-top: 5rpx;
		color: #A9A0A0;
	}

	/* 包含食材 */
	.includeFoodBox {
		border: 2px solid #797979;
		background-color: white;
		border-radius: 15rpx;
		width: 85%;
		padding: 20rpx;
		margin: 0 auto;
		margin-top: 30rpx;
	}

	/* 头部 */
	.includeFoodTopBox {
		display: flex;
	}

	.includeFoodIcon {
		width: 80rpx;
		height: 80rpx;
		margin-top: -10rpx;
	}

	.includeFoodText {
		margin-left: 20rpx;
		font-size: 36rpx;
		letter-spacing: 4rpx;
		margin-top: 15rpx;
	}

	/* 食材项 */
	.foodItemBox {
		/* border-bottom: 1px solid #797979; */
		margin-top: 20rpx;
		justify-content: space-between;
		display: flex;
	}

	.foodItemLeftBox {
		display: flex;
		width: 60%;
		padding: 10rpx;
		
	}

	.foodImage {
		width: 120rpx;
		/* border: 1px solid red; */
		border-radius: 20rpx;
		height: 120rpx;
	}

	.foodInfoBox {
		/* border: 1px solid red; */
		margin-left: 20rpx;
	}

	.foodName {
		font-size: 35rpx;
		margin-top: 10rpx;
		letter-spacing: 4rpx;
	}

	.foodNum {
		margin-top: 15rpx;
		letter-spacing: 4rpx;
		color: #797979;
	}

	.foodCalorieBox {
		/* border: 1px solid red; */
		display: flex;
	}

	.foodCalorieNum {
		font-size: 32rpx;
		letter-spacing: 4rpx;
		color: #797979;
		margin-top: 50rpx;
	}

	.foodGoDetailImg {
		width: 60rpx;
		height: 60rpx;
		margin-top: 40rpx;
	}
</style>