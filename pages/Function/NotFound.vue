<template>
	<view>
		<view class="TipBox">
			<!-- 照片 -->
			<image class="Image" src="../../static/cat.png" mode=""></image>
			<view class="ImageText">猫猫🐱没有找到/(ㄒoㄒ)/~~</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				
			}
		},
		methods: {
			
		}
	}
</script>

<style>
.TipBox{
	margin: 0 auto;
	/* border: 1px solid red; */
	position: absolute;
	top: 40%;
	left: 50%;
	transform: translate(-50%,-45%);
	width: 80%;
}
.Image{
	width: 320rpx;
	height: 180rpx;
	margin-left: 24%;
	/* border: 1px solid red; */
}
.ImageText{
	margin-bottom: 30rpx;
	font-size: 34rpx;
	letter-spacing: 4rpx;
	text-align: center;
}
</style>
