<template>
	<view class="page">
		
		<!-- 头部导航栏 -->
		<view class="nagiveBox">
			<view class="leftImgBox" @click="toRecipe()">
				<image class="leftIcon" src="../../../static/toLeft.png" mode=""></image>
			</view>
			<view class="mealName">🎉您的定制化菜谱生成啦🎉</view>
		</view>
		
		
		<!-- 头部展览栏 -->
		<view class="topShowModule">
			<view class="topImageBox">
				<image class="topImage" src="../../../static/custom.png" mode=""></image>
			</view>
			<view class="topDateBox">
				<view class="topDate">{{recipeInfo.recipeCycle}}天</view>
				<view class="topText">食谱周期</view>
			</view>
			<view class="loseWeightBox">
				<view class="loseWeightNum">{{recipeInfo.expectedLoseWeight+1}}~{{recipeInfo.expectedLoseWeight+2}}斤
				</view>
				<view class="loseWeightText">减重</view>
			</view>
		</view>
		
		<!-- 食谱特点 -->
		<view class="MiddleBox">
			<!-- 食谱特点 -->
			<view class="recipeTrateModule">
				<image class="recipeImage" src="../../../static/salt.png" mode=""></image>
				<view class="recipeName">食谱特点</view>
			</view>
			<view style="height: 20rpx;"></view>
			<view class="recipeTrateBox">
				<view class="recipeTrateText">
					{{recipeInfo.recipePeculiarity}}
				</view>
			</view>
			<view style="height: 40rpx;"></view>
		</view>
		
		<!-- 中部展示栏 -->
		<view class="MiddleBox">
			<view style="height: 40rpx;"></view>
			<view class="ToggleRLModule">
				<!-- 左右切换 -->
				<view class="ToggleBox">
					<image class="ToggleLeft" src="../../../static/qiLeft.png" @click="previousDay" mode=""></image>
					<view class="ToggleDate">
						{{ days[nowDay] }}
					</view>
					<image class="ToggleRight" src="../../../static/qiRight.png" @click="nextDay" mode=""></image>
				</view>
				<!-- 餐食类型 -->
				<view class="mealTypeBox">
					<view class="mealType" :class="{ selected: mealType === 0 }" @click="selectMeal(0)">
						早餐
					</view>
					<view class="mealType" :class="{ selected: mealType === 1 }" @click="selectMeal(1)">
						午餐
					</view>
					<view class="mealType" :class="{ selected: mealType === 2 }" @click="selectMeal(2)">
						晚餐
					</view>
				</view>
				<!-- 菜品展示 -->
				<view class="disheShowModule">
					<view class="dishShowItem" v-for="(item,index) in nowShowMeal" :key="index">
						<view class="dishImageBox">
							<image class="dishImg" :src="item.foodImage" mode="">
							</image>
						</view>
						<view class="dishInfoBox">
							<view class="dishName">{{item.foodName}}</view>
							<view class="dishNum">{{item.foodCalories}}千卡/100克</view>
						</view>
					</view>
					<view style="height: 40rpx;"></view>
					<view class="IconBox">
						<image class="iconImg" src="../../../static/cheese.png" mode=""></image>
					</view>
				</view>
			</view>
			<view style="height: 40rpx;"></view>
		</view>

		

		<!-- 切换菜单 -->
		<view class="qiButton" @click="ToggleRecipe()">
			使用菜单
		</view>

		<view style="height: 200rpx;"></view>
	</view>
</template>

<script>
	import {
		getRecipeInfoByRecipeId
	} from '../../../api/recipe.js'
	import{
		getUserSelectedRecipeByUserId,
		addUserSelectedRecipe,
		shutDownRecipeByUserId
	} from '../../../api/selectedRecipe.js'
	
	export default {
		data() {
			return {
				recipeId: '', //食谱id
				recipeInfo: {}, //食谱信息
				nowDay: 0, //第几天
				mealType: 0, //餐食类型 0早餐 1午餐 2晚餐
				nowShowMeal: [], //当前展示的天食材
				days: ["第一天", "第二天", "第三天", "第四天", "第五天", "第六天", "第七天"],
				selectRecipe:{
					recipeId:0,
					userId:0
				}
			}
		},

		onLoad(option) {
			console.log("定制化菜谱生成成功=>",option);
			if (option.num == 2) {
				console.log("recipeId", option.recipeId);
				this.recipeId = option.recipeId
				this.getRecipeInfoById();
			}
		},


		methods: {
			//跳转食谱首页
			toRecipe(){
				uni.reLaunch({
					url:'/pages/MealQainhome/recipe/recipe'
				})
			},
			
			//根据recipeId获取食谱信息
			getRecipeInfoById() {
				getRecipeInfoByRecipeId(this.recipeId).then((res) => {
						console.log("食谱信息获取成功", res);
						this.recipeInfo = res.data.data,
							this.nowShowMeal = this.recipeInfo.weeklyMeals[this.nowDay][0].BREAKFAST
					})
					.catch((err) => {
						console.log("食谱信息获取失败", err);
					})
			},

			//前一天
			previousDay() {
				if (this.nowDay > 0) {
					this.nowDay--;
					console.log("Selected day index:", this.nowDay);
					//默认餐食类型为早餐
					this.mealType = 0
					this.nowShowMeal = this.recipeInfo.weeklyMeals[this.nowDay][0].BREAKFAST
				}
			},
			
			//后一天
			nextDay() {
				if (this.nowDay < this.days.length - 1) {
					this.nowDay++;
					console.log("Selected day index:", this.nowDay);
					//默认餐食类型为早餐
					this.mealType = 0
					this.nowShowMeal = this.recipeInfo.weeklyMeals[this.nowDay][0].BREAKFAST
				}
			},

			//选择早餐类型
			selectMeal(index) {
				this.mealType = index;
				console.log(index); // 返回选中的索引
				if(this.mealType == 0){ //早餐
					this.nowShowMeal = this.recipeInfo.weeklyMeals[this.nowDay][0].BREAKFAST
				}else if(this.mealType == 1){ //午餐
					this.nowShowMeal = this.recipeInfo.weeklyMeals[this.nowDay][1].LUNCH
				}else if(this.mealType == 2){ //晚餐
					this.nowShowMeal = this.recipeInfo.weeklyMeals[this.nowDay][2].DINNER
				}
			},
			
			//切换菜单
			ToggleRecipe(){
				var that = this 
				uni.showLoading({
					title:'添加中'
				})
				//根据userId 查看当前用户是否存在已经选择的菜谱信息
				var app = getApp().globalData
				if(app.userInfo==null){
					uni.showToast({
						icon:'none',
						title:"网路异常,请重新登录"
					})
					uni.reLaunch({
						url:'/pages/start/login'
					})
				}else{
					getUserSelectedRecipeByUserId(app.userInfo.userId).then((res)=>{
						console.log("查询用户已选食谱信息成功",res);
						if(res.data.message=="用户没有选择食谱饮食计划"){
							//用户没有饮食计划 -> 直接添加
							this.selectRecipe.recipeId = this.recipeId
							this.selectRecipe.userId = app.userInfo.userId
							//为用户添加食谱
							addUserSelectedRecipe(this.selectRecipe).then((res)=>{
								console.log("为用户添加食谱成功",res);
								uni.hideLoading()
								uni.showToast({
									icon:'success',
									title:"添加成功"
								})
								uni.reLaunch({
									url:'/pages/MealQainhome/recipe/recipe'
								})
								
							}).catch((err)=>{
								console.log("为用户添加食谱失败",err);
							})
						}else if(res.data.data !=null){
							//用户当前有食谱信息
							uni.showModal({
									title: '提示',
									content: '当前有进行食谱,是否要更换？',
									success: function(res) {
									if (res.confirm) {
									   //先停用该用户当前已选食谱
										shutDownRecipeByUserId(app.userInfo.userId).then((res)=>{
											console.log("停用成功",res);
											//为用户新添 已选食谱信息
											that.selectRecipe.recipeId = that.recipeId
											that.selectRecipe.userId = app.userInfo.userId
											//为用户添加食谱
											addUserSelectedRecipe(that.selectRecipe).then((res)=>{
												console.log("为用户添加食谱成功",res);
												uni.hideLoading()
												uni.showToast({
													icon:'success',
													title:"添加成功"
												})
												uni.reLaunch({
													url:'/pages/MealQainhome/recipe/recipe'
												})
												
											}).catch((err)=>{
												console.log("为用户添加食谱失败",err);
											})
										})
										.catch((err)=>{
											console.log("停用失败",err);
										})
										
									} 
									else {
										// 执行取消后的操作
									}
								}
							})
						}
					}).catch((err)=>{
						console.log("查询用户已选食谱信息失败",err);
					})
					
				}
			}

		}
	}
</script>

<style>
	.page {
		width: 100%;
		height: 100vh;
		overflow-x: hidden;
		overflow-y: auto;
		-webkit-overflow-scrolling: touch;
	}
	
	/* 头部导航栏 */
	.nagiveBox{
		width: 95%;
		margin: 0 auto;
		margin-top: 20rpx;
		/* border: 1px solid red; */
		display: flex;
		justify-content: left;
	}
	.leftImgBox{
		margin-top: 5rpx;
	}
	.leftIcon{
		width: 70rpx;
		height: 70rpx;
	}
	.mealName{
		text-align: center;
		height: 80rpx;
		line-height: 80rpx;
		letter-spacing: 4rpx;
		font-size: 40rpx;
		margin-left: 20rpx;
		/* border: 1px solid red; */
		width: 80%;
		font-size: 40rpx;
		/* font-weight: 800; */
	}

	/* 头部展示栏 */
	.topShowModule {
		width: 90%;
		height: 270rpx;
		background-color: white;
		margin: 0 auto;
		margin-top: 60rpx;
		border-radius: 30rpx;
		display: flex;
		justify-content: space-around;
		border: 2px solid #797979;
	}

	.topImageBox {
		margin-top: 25rpx;
	}

	.topImage {
		width: 220rpx;
		height: 220rpx;
	}

	.topDateBox {
		width: 30%;
		text-align: center;
	}

	.topDate {
		font-size: 40rpx;
		margin-top: 75rpx;
		letter-spacing: 4rpx;
	}

	.topText {
		font-size: 40rpx;
		margin-top: 20rpx;
		letter-spacing: 4rpx;
	}

	.loseWeightBox {
		width: 30%;
		text-align: center;
	}

	.loseWeightNum {
		margin-right: 20rpx;
		font-size: 40rpx;
		margin-top: 75rpx;
		letter-spacing: 4rpx;
	}

	.loseWeightText {
		margin-right: 20rpx;
		font-size: 40rpx;
		margin-top: 20rpx;
		letter-spacing: 4rpx;
	}

	/* 中部展示栏 */
	.MiddleBox {
		width: 90%;
		margin: 0 auto;
		margin-top: 80rpx;
		background-color: white;
		border-radius: 30rpx;
		border: 2px solid #797979;
	}

	.ToggleRLModule {
		width: 90%;
		margin: 0 auto;
		background-color: #fff;
		border-radius: 20rpx;
		position: relative;
		border: 2px solid #797979;

	}

	/* 左右切换 */
	.ToggleBox {
		display: flex;
		width: 50%;
		justify-content: space-evenly;
		margin: 0 auto;
		margin-top: 30rpx;
	}

	.ToggleLeft {
		width: 50rpx;
		height: 50rpx;
	}

	.ToggleDate {
		font-size: 38rpx;
	}

	.ToggleRight {
		width: 50rpx;
		height: 50rpx;
	}

	/* 餐食类型 */
	.mealTypeBox {
		display: flex;
		width: 90%;
		margin: 0 auto;
		margin-top: 20rpx;
		justify-content: space-around;
		letter-spacing: 4rpx;
		font-size: 34rpx;
	}

	/* .breakfast,
	.lunch,
	.dinner {
		font-size: 28rpx;
		font-weight: bold;
		padding: 10rpx 20rpx;
		border-radius: 20rpx;
		background-color: #f5f5f5;
	}
	 */

	.mealType {
		font-size: 28rpx;
		font-weight: bold;
		padding: 10rpx 20rpx;
		border-radius: 20rpx;
		cursor: pointer;
	}

	.selected {
		background-color: #dcdcdc;
	}



	/* 菜品展示 */
	.disheShowModule {}

	.dishShowItem {
		width: 88%;
		margin: 0 auto;
		margin-top: 20rpx;
		display: flex;
	}

	.dishImageBox {}

	.dishImg {
		border-radius: 20rpx;
		width: 110rpx;
		height: 110rpx;
	}

	.dishInfoBox {
		width: 80%;
		margin-left: 20rpx;
	}

	.dishName {
		margin-top: 10rpx;
		letter-spacing: 4rpx;
		font-size: 34rpx;
	}

	.dishNum {
		margin-top: 20rpx;
		letter-spacing: 4rpx;
		font-size: 25rpx;
		color: #B2ABAB;
	}

	.IconBox {
		position: absolute;
		bottom: 20rpx;
		right: 80rpx;
		width: 80rpx;
		height: 140rpx;
	}

	.iconImg {
		width: 200rpx;
		height: 200rpx;
	}

	/* 食谱特点 */
	.recipeTrateModule {
		display: flex;
	}

	.recipeImage {
		width: 80rpx;
		height: 80rpx;
		margin-top: 20rpx;
		margin-left: 20rpx;
	}

	.recipeName {
		font-size: 34rpx;
		letter-spacing: 4rpx;
		margin-top: 40rpx;
	}

	.recipeTrateBox {
		width: 90%;
		margin: 0 auto;
		background-color: #fff;
		border-radius: 20rpx;
		position: relative;
		border: 2px solid #797979;
	}

	.recipeTrateText {
		padding: 20rpx;
		letter-spacing: 4rpx;
		font-size: 30rpx;
	}

	/* 切换菜单 */
	.qiButton {
		width: 70%;
		height: 60rpx;
		line-height: 60rpx;
		text-align: center;
		color: white;
		padding: 10rpx;
		font-size: 35rpx;
		letter-spacing: 4rpx;
		background-color: #fdbd42;
		margin: 0 auto;
		margin-top: 80rpx;
		border-radius: 15rpx;
		/* border: 1px solid red; */
	}
</style>