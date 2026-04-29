<template>
	<view>
		<!-- 搜索框 -->
		<view class="searchModule">
			<view class="searchBox">
				<image class="searchIcon" src="../../../static/search.png" ></image>
			</view>
			<view class="searchInputBox">
				<input class="searchInput" v-model="searchFood" @confirm="goSearchFood()" type="text" placeholder="海量食谱一键搜索">
			</view>
			<view class="searchText" @click="goSearchFood()">
				搜索
			</view>
		</view>
		
		
		<!-- 两模块 -->
		<view class="twoModuleBox">
			<!-- 营养评估 -->
			<view class="oneModule" @click="getEvaluate()">
				<view class="oneModuleText">
					营养评估
				</view>
				<view class="oneModuleImageBox">
					<image class="oneModuleImage" src="../../../static/assessment.png" mode=""></image>
				</view>
				
			</view>
			<!-- 专属定制食谱 -->
			<view class="twoModule" @click="goCustomRecipePage()">
				<view class="twoTextBox">
					<view class="twoModuleText">
						专属定
					</view>
					<view class="twoModuleText">
						制食谱
					</view>
				</view>
				<view class="twoModuleImageBox">
					<image class="twoModuleImage" src="../../../static/customRecipe.png" mode=""></image>
				</view>
				
			</view>
		</view>
		<!-- 热门食谱 -->
		<!-- 热门食谱标题 -->
		<view class="hotRecipeTitleBox">
			<view class="hotImageBox">
				<image class="hotImage" src="../../../static/hotRecipe.png" ></image>
			</view>
			<view class="hotText">热门食谱</view>
		</view>
		
		
		<!-- 热门食谱项 -->
		<view class="recipeBigModule" >
			<view class="hotReciptItemBox" v-for="(item,index) in recipeInfoList" @click="goRecipeByRecipeId(item.recipeId)" >
				<!-- 照片 -->
				<view class="hotRecipeImageBox">
					<image class="hotRecipeImage" :src="item.recipeImage" mode=""></image>
				</view>
				<!-- 菜谱内容 -->
				<view class="recipeContentBox">
					<!-- 菜谱周期 -->
					<view class="recipeTimeModule">
						<view class="recipeImagBox">
							<image class="reciptImage" src="../../../static/clock.png" mode=""></image>
						</view>
						<view class="recipeTimeText">
							餐谱周期:{{item.recipeCycle}}天
						</view>
					</view>
					<!-- 菜谱名称 -->
					<view class="recipeNameModule">
						<view class="recipeNameBox">
							<view class="recipeName">{{item.recipeName}}</view>
							<view class="recipeLevel">{{item.recipeBriefly}}</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		
		
		
		<view style="height: 150rpx;"></view>
		
	</view>
</template>

<script>
	import {getRecipeByrecipeType} from '../../../api/recipe.js'
	export default {
		
		data() {
			return {
				recipeType:'',//1减肥 2更健康 3身体排毒 4更有活力
				recipeInfoList:[],//食谱信息
				searchFood:'' //搜索的食物名称
			}
		},
		
		
		onShow() {
			const userTargetType = getApp().globalData.userHadit.userTargetType
			if(userTargetType ==1){ //减肥
				this.recipeType =3 
			}else if(userTargetType ==2){ //更健康
				this.recipeType =4
				console.log("是=>",this.recipeType);
			}else if(userTargetType ==3){ //身体排毒
				this.recipeType =5
			}else if(userTargetType ==4){ //更有活力
				this.recipeType =6
			}
			//根据用户偏好类型 获取食谱信息
			this.getRecipeByuserType()
		},
		
		
	  methods: {
		//根据用户偏好类型推荐菜谱
		getRecipeByuserType(){
			getRecipeByrecipeType(this.recipeType).then((res)=>{
				console.log("获取食谱信息成功",res);
				this.recipeInfoList = res.data.data
			})
			.catch((err)=>{
				console.log("获取食谱信息失败",res);
			})
		},
		//跳转到 营养评估
		getEvaluate(){
			uni.navigateTo({
				url:'/pages/MealQainhome/recipe/evaluate'
			})
		},
		
		//跳转到专属定制食谱
		goCustomRecipePage(){
			uni.navigateTo({
				url:'/pages/MealQainhome/recipe/personrecipe'
			})
		},
		
		//搜索食材
		goSearchFood(){
			console.log("搜索是的食材内容",this.searchFood);
			if(this.searchFood==''){
				uni.showToast({
					icon:'none',
					title:"搜索内容不能为空"
				})
			}else{
				//跳转到搜索详情页
				uni.navigateTo({
					url:`/pages/MealQainhome/recipe/search?searchFoodText=${this.searchFood}&num=1`
				})
					this.searchFood = ''
			}
		},
		//跳转某一具体食谱
		goRecipeByRecipeId(recipeId){
			uni.navigateTo({
				url:`/pages/MealQainhome/recipe/daliyrecipe?recipeId=${recipeId}&num=1`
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
	/* 搜索框 */
	.searchModule{
		border: 2px  solid #797979;
		display: flex;
		background-color: white;
		width: 93%;
		margin: 0 auto;
		border-radius: 18rpx;
		margin-top: 50rpx;
	}
	.searchBox{
		margin-top: 10rpx;
		margin-left: 20rpx;
	}
	.searchIcon{
		width: 55rpx;
		height: 55rpx;
	}
	
	.searchInputBox{
		width: 80%;
		margin-top: 20rpx;
		margin-left: 15rpx;
	}
	.searchInput{
		font-size: 34rpx;
		letter-spacing: 4rpx;
	}
	.searchText{
		width: 100rpx;
		margin-top: 15rpx;
		font-size: 34rpx;
		letter-spacing: 4rpx;
		color: #BF4A36;
	}
	
	
	/* 两模块 */
	.twoModuleBox{
		/* border: 1px solid red; */
		display: flex;
		width: 96%;
		margin: 0 auto;
		margin-top: 40rpx;
		justify-content: space-around;
	}
	/* 营养评估 */
	.oneModule{
		width: 45%;
		height: 180rpx;
		border-radius: 20rpx;
		border: 2px solid #797979;
		display: flex;
		background-color: white;
		
	}
	.oneModuleText{
		font-size: 45rpx;
		width: 45%;
		letter-spacing: 8rpx;
		margin-top: 28rpx;
		margin-left: 22rpx;
	}
	.oneModuleImageBox{
		/* border: 1px solid red; */
	}
	.oneModuleImage{
		width: 160rpx;
		height: 160rpx;
		margin-top: -15rpx;
		margin-right: 20rpx;
	}
	/* 专属定制食谱 */
	.twoModule{
		width: 45%;
		border-radius: 20rpx;
		border: 2px solid #797979;
		display: flex;
		background-color: white;
	}
	.twoTextBox{
		width: 200rpx;
		/* border: 1px solid red; */
		margin-top: 20rpx;
		margin-left: 10rpx;
		line-height: 70rpx;
	}
	.twoModuleText{
		font-size: 45rpx;
		margin-left: 10rpx;
		letter-spacing: 8rpx;
	}
	.twoModuleImageBox{
		/* border: 1px solid red; */
	}
	.twoModuleImage{
		width: 150rpx;
		height: 150rpx;
		margin-top: 10rpx;
	}
	
	/* 热门食谱 */
	.recipeBigModule{
		/* border: 1px solid red; */
		margin-top: -40rpx;
	}
	/* 热门食谱标题 */
	.hotRecipeTitleBox{
		display: flex;
		width: 95%;
		margin: 0 auto;
		margin-top: 20rpx;
	}
	.hotImageBox{
		
	}
	.hotImage{
		width: 160rpx;
		height: 160rpx;
	}
	.hotText{
		font-size: 45rpx;
		letter-spacing: 8rpx;
		margin-top: 50rpx;
		margin-left: 20rpx;
	}
	
	/* 热门食谱项 */
	.hotReciptItemBox{
		background-color: white;
		width: 90%;
		margin: 0 auto;
		margin-top: 30rpx;
		border: 2px solid #797979;
		border-radius: 30rpx;
		display: flex;
	}
	/* 照片 */
	.hotRecipeImageBox{
		padding: 20rpx 20rpx 10rpx 25rpx;
		width: 30%;
		border-right: 2px dashed  #c3c3c3;
	}
	.hotRecipeImage{
		width: 200rpx;
		border-radius: 20rpx;
		height: 200rpx;
	}
	/* 菜谱内容 */
	.recipeContentBox{
		/* border: 1px solid red; */
		width: 60%;
	}
	/* 菜谱周期 */
	.recipeTimeModule{
		display: flex;
		width: 75%;
		margin-left: 120rpx;
		margin-top: 5rpx;
		/* border: 1px solid red; */
	}
	.recipeImagBox{
		
	}
	.reciptImage{
		width: 70rpx;
		height: 70rpx;
		margin-top: -5rpx;
	}
	.recipeTimeText{
		font-size: 32rpx;
		letter-spacing: 4rpx;
		margin-top: 10rpx;
	}
	/* 菜谱名称 */
	.recipeNameModule{
		display: flex;
		/* border: 1px solid red; */
		padding-left: 20rpx;
		margin-top: 5rpx;
	}
	.recipeNameBox{
		/* border: 1px solid red; */
	}
	.recipeName{
		/* border: 1px solid red; */
		font-size: 45rpx;
		letter-spacing: 4rpx;
		/* font-weight: 800; */
		color: #fbc8c3;
	}
	.recipeLevel{
		font-size: 30rpx;
		margin-top: 15rpx;
		margin-left: 20rpx;
		letter-spacing: 4rpx;
	}
	
</style>
