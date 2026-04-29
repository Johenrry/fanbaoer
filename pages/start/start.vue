<template>
	<view class="sub_page" @click="login">
		<view class="text_box" >
			<view class="vertical_textOne">世界这么大</view>
			<view class="vertical_textTwo">我们去吃吃看</view>
		</view>
		<!-- 底部Logo-->
		<view class="buttomBox">
			<image src="../../static/buttomLogo.png" class="buttom_image"></image>
			<view  class="buttomText" >饭饱宝</view>
		</view>
	</view>
</template>

<script>
	export default {
		methods: {
			login() {
				uni.navigateTo({
					url: '/pages/start/login'
				});
			}
		}
	}
</script>

<style>
	page {
		width: 100%;
		height: 100%;
		background-color: white;
		display: flex;
		flex-direction: column;
	}

	@font-face {
		font-family: 'CustomFontForSubPage';
		src: url('@/static/fonts/zhanku.ttf') format('truetype');
	}

	.sub_page {
		font-family: 'CustomFontForSubPage', sans-serif;
	}
	
	.text_box{
		display: flex;
		justify-content:space-evenly;
		/* border: 1px solid red; */
		width: 70%;
		margin: 0 auto;
		margin-top: 80rpx;
	}

	.vertical_textOne {
		height: 370rpx;
		background-color: #e3f3ff;
		writing-mode: vertical-rl;
		/* 垂直书写模式，文字从右到左 */
		text-orientation: upright;
		/* 文字方向直立 */
		font-size: 58rpx;
		padding-top: 40rpx;
		border-radius: 40rpx;
		font-weight: 400;
		color: #5b9bce;
		letter-spacing: 10rpx;
		line-height: 2;
	}
	
	.vertical_textTwo {
		margin-top: 140rpx;
		height: 440rpx;
		background-color: #fef4e4;
		writing-mode: vertical-rl;
		/* 垂直书写模式，文字从右到左 */
		text-orientation: upright;
		/* 文字方向直立 */
		font-size: 58rpx;
		padding-top: 35rpx;
		border-radius: 40rpx;
		font-weight: 400;
		color: #F79D0D;
		letter-spacing: 10rpx;
		line-height: 2;
	}
	.buttomBox{
		margin-top: 200rpx;
	}
	.buttom_image{
		padding-left:110rpx;
		width: 520rpx;
		height: 300rpx;
	}
	.buttomText{
		margin-top: 20rpx;
		text-align: center;
		font-size: 55rpx;
		letter-spacing: 8rpx;
	}
</style>