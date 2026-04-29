<template>
	<view>
		<view style="height: 20rpx;"></view>
		<!-- 定制食谱记录 -->
		<view :style="{ display: orHave==false ?'block':'none'}" class="customRecipeItem" v-for="(item,index) in historyList" @click="goShowCustomRecipe(item.recipeId)" >
			<view class="topBox"> 
				<view class="title">第{{index+1}}次定制记录</view>
				<view class="iconBox">
					<image class="iconImg" src="../../../static/customHistory.png" mode=""></image>
				</view>
			</view>
			<view class="time">{{item.customRecipeRecordTime}}</view>
		</view>
		<view style="height: 100rpx;"></view>
		
		<!-- 缺省页面 -->
		<view class="TipBox" :style="{ display: orHave==true ?'block':'none'}">
			<image class="Image" src="../../../static/cat.png" mode=""></image>
			<view class="ImageText">猫猫🐱没有找到/(ㄒoㄒ)/~~</view>
		</view>
	</view>
</template>

<script>
	import {getCustomHistoryByUserId} from '../../../api/recipe.js'
	export default {
		data() {
			return {
				orHave:false ,//是否没有饮食分享信息
				userId:0,//用户id 
				historyList:[],//生成记录
			}
		},
		
		onShow() {
			var app = getApp().globalData
			if(app.userInfo == null){
				uni.showToast({
					icon:'none',
					title:"账户异常请重新登录"
				})
				uni.reLaunch({
					url:'/pages/start/login'
				})
			}else{
				this.userId = app.userInfo.userId
				this.getAllCustomHistory()
			}
		},
		
		methods: {
			//获取用户
			getAllCustomHistory(){
				getCustomHistoryByUserId(this.userId).then((res)=>{
					console.log("定制食谱记录获取成功",res);
					this.historyList = res.data.data
					if(this.historyList.length<=0){
						this.orHave = true
					}
				})
				.catch((err)=>{
					console.log("定制食谱记录获取失败",err);
				})
			},
			
			//跳转查看详细定制食谱记录
			goShowCustomRecipe(recipeId){
				uni.navigateTo({
					url:`/pages/MealQainhome/recipe/daliyrecipe?recipeId=${recipeId}&num=1`
				})
			}
		}
	}
</script>

<style>
	uni-page-head .uni-page-head__title {
		font-size: 38rpx !important;
		line-height: 60rpx !important;
		font-weight: normal;
	}
	
	page {
		width: 100%;
		height: 100%;
		overflow-x: hidden;
		overflow-y: scroll;
		-webkit-overflow-scrolling: touch;
	}
	
	/* 定制食谱记录 */
	.customRecipeItem{
		border: 2px solid #797979;
		width: 85%;
		margin: 0 auto;
		margin-top: 40rpx;
		background-color: white;
		border-radius: 20rpx;
		padding: 20rpx;
	}
	.topBox{
		/* border: 1px solid red; */
		justify-content: space-between;
		display: flex;
	}
	.title{
		font-size: 38rpx;
		margin-top: 30rpx;
		margin-left: 20rpx;
		letter-spacing: 4rpx;
	}
	.iconBox{
		
	}
	.iconImg{
		margin-top: -20rpx;
		width: 160rpx;
		height: 180rpx;
	}
	.time{
		/* border: 1px solid red; */
		width: 94%;
		letter-spacing: 4rpx;
		margin: 0 auto;
		text-align: right;
		font-size: 30rpx;
	}
	
	/* 缺省页 */
	.TipBox{
		margin: 0 auto;
		/* border: 1px solid red; */
		position: absolute;
		top: 45%;
		left: 50%;
		transform: translate(-50%,-45%);
		width: 80%;
	}
	.Image{
		width: 300rpx;
		height: 160rpx;
		margin-left: 24%;
		/* border: 1px solid red; */
	}
	.ImageText{
		margin-bottom: 20rpx;
		font-size: 34rpx;
		margin-top: 20rpx;
		letter-spacing: 4rpx;
		text-align: center;
	}
</style>
