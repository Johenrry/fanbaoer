<template>
	<view>
		<!-- 头部 搜索框 -->
		<view class="topSearchModule">
			<view class="topSearchBox">
				<view class="searchIconBox">
					<image class="searchIcon" src="../../../static/search.png" mode=""></image>
				</view>
				<view class="searchInputBox">
					<input class="searchInput" type="text" v-model="searchFoodText" placeholder="输入食物名称" />
				</view>
				<view class="searchText"  @click="selectAllFood()">
					搜索
				</view>
			</view>
		</view>
		
		
		<!-- 底部 搜索详情页 -->
		<view class="buttomSearchDetileBox">
			<!-- 搜索详情项 -->
			<view class="searchDetalItem"  v-for="(item,index) in matchFoodList" @click="goFoodDetails(item.foodId)" >
				<view class="searchDetailBox" >
					<view class="searchFoodName">{{item.foodName}}</view>
					<view class="searchFoodCar">{{item.foodCalories}}千卡/100克</view>
				</view>
				<view class="toDetailFood" >
					<image class="toDetailIcon" src="../../../static/toRight.png" mode=""></image>
				</view>
				
			</view>
		</view>
	</view>
</template>

<script>
	import {selectAllFoodByBlur} from '../../../api/food.js'
	export default {
		
		data() {
			return {
				searchFoodText:'',//搜索的内容
				matchFoodList:[]
			}
		},
		
		
		onLoad(option){
			if(option.num==1){
				console.log("搜索的内容",option.searchFoodText);
				this.searchFoodText = option.searchFoodText
				this.selectAllFood()
			}
			
		},
	
	  methods: {
		//搜索食材
		selectAllFood(){
			if(this.searchFoodText==''){
				uni.showToast({
					icon:'none',
					title:"请输入食物名称"
				})
			}else{
				this.matchFoodList = []
				selectAllFoodByBlur(this.searchFoodText).then((res)=>{
					console.log("食材搜索成功",res);
					this.matchFoodList = res.data.data
				})
				.catch((err)=>{
					console.log("食材搜索失败",err);
				})
			}
			
		},
		
		//跳转 食材详情页
		goFoodDetails(foodId){
			uni.navigateTo({
				url:`/pages/MealQainhome/recipe/food?foodId=${foodId}&num=1`
			})
		}
		
	  }
	}
</script>

<style>
	page{
		width: 100%;
		overflow-x: hidden;
		overflow-y: scroll;
		-webkit-overflow-scrolling: touch;
	}
	/* 头部搜索框 */
	.topSearchModule{
		/* border: 1px solid red; */
		height: 120rpx;
		border-bottom: 2px solid #797979;
	}
	.topSearchBox{
		display: flex;
		z-index: -999;
		border: 2px solid #b4b4b4;
		width: 90%;
		height: 85rpx;
		margin: 0 auto;
		margin-top: 40rpx;
		border-radius: 20rpx;
		background-color: white;
	}
	.searchIconBox{
		
	}
	.searchIcon{
		width: 60rpx;
		height: 60rpx;
		margin-top: 10rpx;
		margin-left: 20rpx;
	}
	.searchInputBox{
		width: 80%;
		margin-top: 15rpx;
		margin-left: 15rpx;
	}
	.searchInput{
		font-size: 38rpx;
		letter-spacing: 4rpx;
	}
	.searchText{
		width: 120rpx;
		/* border: 1px solid red; */
		font-size: 40rpx;
		letter-spacing: 4rpx;
		padding: 20rpx;
		height: 25rpx;
		line-height: 25rpx;
		margin-top: 12rpx;
		color: #BF4A36;
		margin-left: 20rpx;
	}
	/* 底部 搜索详情项 */
	.buttomSearchDetileBox{
		height: 100vh;
		position: fixed;
		width: 100%;
		background-color: white;
	}
	/* 搜索详情项 */
	.searchDetalItem{
		border-bottom: 2px solid #b4b4b4;
		width: 90%;
		margin: 0 auto;
		display: flex;
		justify-content: space-between;
		padding-bottom: 20rpx;
		margin-top: 30rpx;
	}
	.searchDetailBox{
		/* border: 1px solid red; */
		
	}
	.searchFoodName{
		font-size: 40rpx;
		letter-spacing: 4rpx;
	}
	.searchFoodCar{
		margin-top: 14rpx;
		letter-spacing: 4rpx;
		font-size: 30rpx;
	}
	.toDetailFood{
		margin-top: 20rpx;
	}
	.toDetailIcon{
		width: 70rpx;
		height: 70rpx;
	}
</style>
