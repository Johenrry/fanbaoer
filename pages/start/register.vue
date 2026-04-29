<template>
	<view>
		<!-- 标题 -->
		<view class="titleBox">
			<view class="titleImageBox">
				<image class="titleIcon" src="../../static/creatAccount.png"></image>
			</view>
			<view class="titleText">
				<view class="titleTextOne">
					创建账号
				</view>
				<view class="titleTextTwo">
					欢迎加入小饭团🍙的大家庭!
				</view>
			</view>
		</view>
		<!-- 输入框 -->
		<!-- 输入框 -->
		<view class="inputBox">
			<!-- 手机号输入框 -->
			<view class="phoneBox">
				<image class="phoneIcon" src="../../static/userName.png"></image>
				<view class="phoneInputBox">
					<input class="phoneInput" v-model="obj.accountUsername" type="tel" placeholder="输入你的手机号" />
				</view>
			</view>
			<!-- 密码输入框 -->
			<view class="passwordBox">
				<image class="passwordIcon" src="../../static/password.png"></image>
				<view class="passwordInputBox">
					<input class="passwordInpt" v-model="obj.accountPassword" type="safe-password" placeholder="输入密码">
				</view>
			</view>

			<!-- 注册按钮 -->
			<view class="RegisterBox" @click="register()">
				注册
			</view>


		</view>

	</view>
</template>

<script>
	import {
		registerAccount
	} from '../../api/register'
	export default {
		data() {
			return {
				obj:{
					accountPassword:'', //用户密码
					accountType:2, //用户类型
					accountUsername:'' //手机号
				}
			}
		},

		onLoad() {

		},
		
		onShow() {
			
		},

		methods: {
			//注册账户信息
			register(){
				console.log("obj",this.obj);
				//手机号正则判断
				let reg = /^((13[0-9])|(14[0-9])|(15[0-9])|(17[0-9])|(18[0-9]))\d{8}$/;
				if(!reg.test(this.obj.accountUsername)){
					uni.showToast({
						icon:'none',
						title:"请输入正确的11位手机号"
					})
					this.obj.accountUsername = ''
				}else if(this.obj.accountPassword==''||this.obj.accountUsername==''){
					//信息判空
					uni.showToast({
						icon:"none",
						title:"信息不能为空"
					})
				}else{
					//添加账户信息
					registerAccount(this.obj).then((res)=>{
						console.log("注册成功",res);
						if(res.data.code==200){
							uni.showToast({
								icon:"success",
								title:"注册成功"
							})
							//注册成功,跳转到登录页
							uni.redirectTo({
								url:'/pages/start/login'
							})
						}
					}).catch((err)=>{
						console.log("注册账户失败",err);
						
					})
					
					
				}
				
				
			}
		}
	}
</script>

<style>
	page {
		width: 100%;
		background-color: white;
	}

	/* 标题 */
	.titleBox {
		width: 80%;
		margin: 0 auto;
		margin-top: 40rpx;
		display: flex;
		/* border: 1px solid red; */
	}

	.titleIcon {
		width: 200rpx;
		height: 200rpx;
	}

	.titleText {
		margin-top: 10rpx;
		/* border: 1px solid red; */
	}

	.titleTextOne {
		font-size: 45rpx;
		margin-top: 28rpx;
		letter-spacing: 4rpx;
	}

	.titleTextTwo {
		margin-top: 25rpx;
	}

	/* 输入框 */
	.inputBox {
		width: 75%;
		height: 500rpx;
		margin: 0 auto;
		margin-top: 50px;
		padding: 20rpx;
		border: 2px solid #797979;
		border-radius: 20rpx;
	}

	/* 手机号输入框 */
	.phoneBox {
		display: flex;
		margin-top: 55rpx;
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
		margin-top: 100rpx;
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

	.RegisterBox {
		width: 60%;
		margin: 0 auto;
		margin-top: 100rpx;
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
</style>