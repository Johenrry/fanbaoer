<template>
	<view>
		<!-- Logo -->
		<view class="LoginBigBox">
			<view class="LogoBox">
				<image class="LogoImage" src="../../static/buttomLogo.png" />
			</view>
		</view>
		<!-- 输入框 -->
		<view class="inputBox">
			<!-- 手机号输入框 -->
			<view class="phoneBox">
				<image class="phoneIcon" src="../../static/userName.png"></image>
				<view class="phoneInputBox">
					<input class="phoneInput" v-model="obj.userName" type="tel" placeholder="输入你的手机号" />
				</view>
			</view>
			<!-- 密码输入框 -->
			<view class="passwordBox">
				<image class="passwordIcon" src="../../static/password.png"></image>
				<view class="passwordInputBox">
					<input class="passwordInpt" v-model="obj.password" type="safe-password" placeholder="输入密码">
				</view>
			</view>
		</view>

		<!-- 登录按钮 -->
		<view class="LoginBox" @click="GoLogin()">
			登录
		</view>

		<!-- 注册跳转 -->
		<view class="goRegister" @click="goRegister()">
			没有账号?前去注册
		</view>
	</view>
</template>

<script>
	
	import { login,loginByToken } from '../../api/login'
	export default {

		data() {
			return {
				obj: {
					password: '123456', //用户密码
					userName: '13171789865', //手机号
				}
			}
		},

		onLoad() {

		},

		onShow() {

		},

		methods: {
			//登录
			GoLogin(){
				console.log("obj",this.obj);
				//判断是否为空
				if(this.obj.userName==''||this.obj.password==''){
					uni.showToast({
						icon:'error',
						title:"信息不能为空"
					})
				}else{
					//登录
					login(this.obj.password,this.obj.userName).then((res)=>{
						console.log("token=>",res);
						if(res.data.data=="密码错误"){
							uni.showToast({
								icon:'error',
								title:"用户名/密码错误"
							})
						}else if(res.data.code==200){
							var token= res.data.data ;
							loginByToken(token).then((res)=>{
								console.log("用户登录成功",res);
								if(res.data.code==200){
									getApp().globalData.accountInfo = res.data.data.account;
									if(res.data.data.userInfo==null){
										//跳转到答题页面
										uni.reLaunch({
											url:'../start/personaltest/question1'
										})
									}else{
										getApp().globalData.userInfo = res.data.data.userInfo;
										getApp().globalData.userHadit = res.data.data.userHadit;
										//跳转到台账页面 
										uni.reLaunch({
											url:'../MealQainhome/ditsheet/dietsheet'
										})
									}
								}else{
									uni.showToast({
										icon:'error',
										title:"登录失败"
									})
								}
							})
							.catch((err)=>{
								console.log("用户登录失败",err);
								uni.showToast({
									icon:'error',
									title:"登录失败"
								})
							})
						}
						
						
					}).catch((err)=>{
						console.log("登录失败",err);
					})
				}
			},

			//跳转到注册页
			goRegister() {
				uni.navigateTo({
					url: '/pages/start/register'
				})
			}
		}
	}
</script>

<style>
	page {
		width: 100%;
		background-color: white;
	}

	/* Logo */
	.LoginBigBox {
		width: 80%;
		margin: 0 auto;
		margin-top: 100rpx;
	}

	.LogoBox {
		width: 68%;
		margin: 0 auto;
	}

	.LogoImage {
		width: 420rpx;
		height: 280rpx;
	}

	/* 输入框 */
	.inputBox {
		width: 75%;
		margin: 0 auto;
		margin-top: 50px;
		/* border: 1px solid red; */
	}

	/* 手机号输入框 */
	.phoneBox {
		display: flex;
		margin-top: 10rpx;
		padding-bottom: 10rpx;
		border-bottom: 2px solid #d7d0cf;
	}

	.phoneIcon {
		width: 60rpx;
		height: 60rpx;
	}

	.phoneInputBox {
		margin-top: 15rpx;
		padding-left: 15rpx;
	}

	.phoneInput {
		font-size: 30rpx;
		letter-spacing: 8rpx;
		color: black;
	}

	/* 密码输入框 */
	.passwordBox {
		display: flex;
		margin-top: 40rpx;
		padding-bottom: 10rpx;
		border-bottom: 2px solid #d7d0cf;
	}

	.passwordIcon {
		width: 55rpx;
		height: 55rpx;
	}

	.passwordInputBox {
		margin-top: 10rpx;
		padding-left: 15rpx;
		letter-spacing: 4rpx;
	}

	.passwordInpt {
		font-size: 30rpx;
		letter-spacing: 8rpx;
		color: black;
	}

	/* 登录按钮 */
	.LoginBox {
		width: 60%;
		margin: 0 auto;
		margin-top: 160rpx;
		height: 70rpx;
		border-radius: 25rpx;
		background-color: black;
		color: white;
		color: white;
		text-align: center;
		font-size: 40rpx;
		letter-spacing: 8rpx;
		line-height: 70rpx;
	}

	/* 注册跳转 */
	.goRegister {
		/* border: 1px solid red; */
		width: 75%;
		margin: 0 auto;
		margin-top: 220rpx;
		text-align: center;
		font-size: 30rpx;
		letter-spacing: 6rpx;
		color: #c6c0b6;
	}
</style>