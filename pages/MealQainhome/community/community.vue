<template>
	<view>
		<scroll-view scroll-y class="container">
			<view class="nav_box" >
				<view class="nav">
					<text :class="{'active': selectedType === 0}" @click="filterRecipce(0)">推荐</text>
					<text :class="{'active': selectedType === 1}" @click="filterRecipce(1)">早餐</text>
					<text :class="{'active': selectedType === 2}" @click="filterRecipce(2)">午餐</text>
					<text :class="{'active': selectedType === 3}" @click="filterRecipce(3)">晚餐</text>
				</view>
			</view>
			
			<view class="recipce_list">
				<view v-for="item in recipce_sharing_list" :key="item.recipce_sharing_id" @click="goRecipeSharingDetail(item.recipeSharingId)" class="recipce_item">
					<image :src="item.recipeSharingImage" class="recipce_image"></image>
					<view class="recipce_info">
						<text class="recipce_title">{{ item.recipeSharingTitle }}</text><br>
						<text class="recipce_detail">{{ item.includeCalorie }}千卡/每份</text>
						<view class="user_info">
							<text class="user_name">{{item.user.nickname}}</text>
						</view>
					</view>
				</view>
			</view>
			<view style="height: 100rpx;"></view>
			
		</scroll-view>
		<!-- 发帖子 -->
		<view class="publish" @click="goAddShareRecipe()">
			<image class="publishIcon" src="../../../static/write.png" mode=""></image>
		</view>
	</view>
</template>

<script>
	import{getAllRecipeSharing,getAllRecipeSharingByType} from '../../../api/community.js'
	export default {
		data() {
			return {
				selectedType: 0, // 0全部(推荐) 1早餐 2午餐 3晚餐
				recipce_sharing_list:[] //饮食分享信息
				}
		},
		
		onLoad() {
			//获取饮食分享内容
			this.getAllRecipeSharingInfo()
		},
		
		methods: {
			//获取饮食分享内容
			getAllRecipeSharingInfo(){
				this.recipce_sharing_list=[]
				if(this.selectedType ==0){
					getAllRecipeSharing().then((res)=>{
						console.log("所有饮食分享内容获取成功=>",res);
						this.recipce_sharing_list = res.data.data
					}).catch((err)=>{
						console.log("获取全部饮食分享内容失败",err);
					})
				}else{
					getAllRecipeSharingByType(this.selectedType).then((res)=>{
						console.log("获取制定类型的饮食分享内容成功=>",res);
						this.recipce_sharing_list = res.data.data
					}).catch((err)=>{
						console.log("获取制定类型的饮食分享内容失败",err);
					})
				}
			},
		
			//切换不同餐食类型
			filterRecipce(type) {
				this.selectedType = type;
				//重新获取指定餐食类型的饮食分享
				this.getAllRecipeSharingInfo()
			},
			//跳转到饮食分享详情页
			goRecipeSharingDetail(recipeSharingId){
				uni.navigateTo({
					url:`/pages/MealQainhome/community/dietsharedetails?recipeSharingId=${recipeSharingId}`
				})
			},
			//添加饮食分享
			goAddShareRecipe(){
				uni.navigateTo({
					url:'/pages/MealQainhome/community/createdietshare'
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
	
	.container {
		height: 100vh;
		overflow-y: scroll;
	}
	.nav_box{
		/* border: 1px solid red; */
		background-color: #fcfceb;
		position: fixed;
		/* margin-top: 5rpx; */
		z-index: 999;
		width: 100%;
	}

	.nav {
		display: flex;
		justify-content: space-around;
		/* border-top: 2px solid #b1b1b1; */
		border-bottom: 2px solid #b1b1b1;
		padding-bottom: 15rpx;
		margin-bottom: 20px;

	}

	.nav text {
		font-size: 36rpx;
		letter-spacing: 8rpx;
		margin-top: 20rpx;
		color: #666;
	}

	.nav text.active {
		color: #f00;
		font-weight: bold;
	}

	.recipce_list {
		/* border: 1px solid red; */
		position: absolute;
		top: 130rpx;
		left: 30rpx;
		display: flex;
		flex-wrap: wrap;
		/* border: 1px solid red; */
		width: 92%;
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
		margin-top: 25rpx;
		margin-right: 10rpx;
	}

	.user_name {
		font-size: 28rpx;
		color: #333;
	}
	/* 发布按钮样式 */
	.publish {
		position: fixed;
		bottom: 140rpx;
		right: 40rpx;
		width: 100rpx;
		height: 100rpx;
		border-radius: 50%;
		background-color: #f79d0d;
		display: flex;
		justify-content: center;
		align-items: center;
		box-shadow: 0 10rpx 20rpx rgba(0, 0, 0, 0.2);
		z-index: 1000;
	}

	.publishIcon {
		width: 60rpx;
		height: 60rpx;
	}
</style>