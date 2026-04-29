<template>
	<view>
		<view class="recipce_list" :style="{ display: orHave==false ?'block':'none'}">
			<view v-for="item in shareFoodList" :key="item.recipce_sharing_id"  class="recipce_item">
				<image :src="item.recipeSharingImage" class="recipce_image" @click="goRecipeSharingDetail(item.recipeSharingId)"></image>
				<view class="recipce_info">
					<text class="recipce_title">{{ item.recipeSharingTitle }}</text><br>
					<text class="recipce_detail">{{ item.includeCalorie }}千卡/每份</text>
				</view>
				<view class="user_info">
					<image @click="deleteRecipeShare(item.recipeSharingId)" class="deleteIcon" src="../../../static/delete.png" mode=""></image>
				</view>
				<view style="height: 20rpx;"></view>
			</view>
		</view>
		
		<view class="TipBox" :style="{ display: orHave==true ?'block':'none'}">
			<image class="Image" src="../../../static/cat.png" mode=""></image>
			<view class="ImageText">猫猫🐱没有找到/(ㄒoㄒ)/~~</view>
		</view>
	</view>
</template>

<script>
	import{getShareingRecipeByUserId,deleteByRecipeSharingId} from '../../../api/recipeSharing.js'
	export default {
		data() {
			return {
				userId:'',//用户id
				shareFoodList:[],//饮食分享列表
				orHave:false //是否没有饮食分享信息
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
				this.getShareingFood()
			}
		},
		
		methods: {
			//根据userId获取饮食分享信息
			getShareingFood(){
				getShareingRecipeByUserId(this.userId).then((res)=>{
					console.log("饮食分享信息获取成功",res);					
					this.shareFoodList = res.data.data
					if(this.shareFoodList.length<=0){
						this.orHave = true
					}
				})
				.catch((err)=>{
						console.log("饮食分享信息获取失败",err);
				})
			},
			//跳转到饮食分享详情页
			goRecipeSharingDetail(recipeSharingId){
				uni.navigateTo({
					url:`/pages/MealQainhome/community/dietsharedetails?recipeSharingId=${recipeSharingId}`
				})
			},
			//删除饮食分享项
			deleteRecipeShare(recipeSharingId){
				var that = this;
				uni.showModal({
						title: '提示',
						// 提示文字
						content: '确定要删除吗?',
						// 取消按钮的文字自定义
						cancelText: "取消",
						// 确认按钮的文字自定义
						confirmText: "删除",
						//删除字体的颜色
						confirmColor:'red',
						//取消字体的颜色
						cancelColor:'#000000',
						success: function(res) {
						if (res.confirm) {
							// 执行确认后的操作
							console.log("要删除的饮食分享id为",recipeSharingId);
							uni.showLoading({
								title:"删除中"
							})
							deleteByRecipeSharingId(recipeSharingId).then((res)=>{
								console.log("删除成功",res);
								uni.showToast({
									icon:'success',
									title:"删除成功"
								})
								that.getShareingFood()
							})
							.catch((err)=>{
								console.log("删除失败",err);
							})
						} 
						else {
							// 执行取消后的操作
						}
					}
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
	
	.recipce_list {
		/* border: 1px solid red; */
		position: absolute;
		top: 40rpx;
		left: 40rpx;
		display: flex;
		flex-wrap: wrap;
		/* border: 1px solid red; */
		width: 90%;
		justify-content: space-between;
		padding-bottom: 80rpx; /* Added padding to the bottom */
	}
	
	.recipce_item {
		width: 44%;
		margin-bottom: 60rpx;
		background-color: #fff;
		border-radius: 30rpx;
		overflow: hidden;
		box-shadow: 0 10rpx 20rpx rgba(0, 0, 0, 0.1);
	}
	
	.recipce_image {
		width: 100%;
		height: 230rpx;
		object-fit: cover;
	}
	
	.recipce_info {
		padding: 10rpx;
	}
	
	.recipce_title {
		font-size: 28rpx;
		font-weight: bold;
		color: #333;
		margin-bottom: 10rpx;
		margin-left: 10rpx;
	}
	
	.recipce_detail {
		font-size: 24rpx;
		color: #999;
		margin-left: 10rpx;
		margin-bottom: 20rpx;
	}
	
	.user_info {
		display: flex;
		align-items: center;
		justify-content: flex-end;
		/* Align to the right */
		margin-top: 15rpx;
		margin-right: 20rpx;
	}
	
	.deleteIcon{
		width: 40rpx;
		height: 40rpx;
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