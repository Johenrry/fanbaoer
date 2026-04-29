<template>
	<view>
		<!-- 任务栏 -->
		<view class="topBox">
			<view class="topImageBox" @click="goCommunity()">
				<image class="topImage" src="../../../static/toLeft.png" mode=""></image>
			</view>
			<view class="topTitle">发布饮食分享</view>
		</view>
		
		
		<!-- 饮食分享信息框 -->
		<view class="shareInfoModule">
			<!-- 照片 -->
			<view class="uploadImageBox">
				<view class="uploadImgText">照片</view>
				<view class="uploadImgBox" @tap="chooseImage">
					<image class="uploadImg" value="index" :src="shareFood.recipeSharingImage || defaultImage" mode="aspectFit">
					</image>
				</view>
			</view>
			<!-- 饮食主题 -->
			<view class="titleBox">
				<view class="titleText">饮食标题</view>
				<view class="titleInputBox">
					<input class="titleInput" type="text" @input="inputFoodTitle()" placeholder="请输入饮食标题" v-model="shareFood.recipeSharingTitle" maxlength="15" />
					<view class="titleInputLimit">
						{{inputSize}}/15
					</view>
				</view>
			</view>
			<!-- 餐食类型 -->
			<view class="mealTypeBox">
				<!-- <view class="mealTypeText">餐食类型</view> -->
				<uni-section title="餐食类型" titleFontSize=35rpx class="mealTypeText">
					<view class="example-body">
						<uni-combox :candidates="candidates" placeholder="请选择餐食类型"
							v-model="foodType"></uni-combox>
					</view>
				</uni-section>

			</view>
		</view>
		<!-- 包含食材信息框 -->
		<view class="foodInfoModule">
			<!-- 标题 -->
			<view class="foodInfoTitle">包含的食物</view>
			<!-- 添加栏 -->
			<view class="foodInfoAddBox" @click="addfood()">
				+
			</view>
			<!-- 添加项 -->
			<view class="foodItemBox" v-for="(item,index) in shareFood.foodList">
				<view class="foodItemLeft">
					<view class="foodImageBox">
						<image class="foodImg" :src="item.foodinfo.foodImage" mode="">
						</image>
					</view>
					<view class="foodInfoDetailBox">
						<view class="foodName">{{item.foodinfo.foodName}}</view>
						<view class="foodG">{{item.foodGrams}}克</view>
					</view>
				</view>
				<view class="foodItemRight" @click="deleteIncludeFood(index)">
					<image class="deleteIcon" src="../../../static/delete.png" mode=""></image>
				</view>
			</view>
			<view style="height: 20rpx;"></view>
		</view>
		
		<!-- 发布按钮 -->
		<view class="publishText" @click="publish()">发布</view>
		<view style="height: 100rpx;"></view>

	</view>
</template>

<script>
	import UniSection from '@dcloudio/uni-ui/lib/uni-section/uni-section.vue';
	import {addRecipeSharing} from '../../../api/recipeSharing.js'
	export default {
		components: {
			UniSection
		},
		data() {
			return {
				candidates: ['早餐', '午餐', '晚餐'],
				defaultImage: '../../../static/uploadImg.png', // 默认显示的图片
				shareFood: {
					foodList: [], //饮食分享中的食材信息
					includeCalorie: 0, //所含卡路里
					includeCarbs: 0, //所含碳水化合物
					includeFat: 0, //所含脂肪
					includeProtein: 0, //所含蛋白质
					recipeSharingImage: '', //照片
					recipeSharingTitle: '', //标题 15字
					recipeSharingType: '', //餐食类型 1早餐 2午餐 3晚餐
					userId: 0 //用户id 
				},
				inputSize:0,//饮食标题字数限制
				foodType:'',//餐食类型
			}
		},
		onLoad(option) {
			console.log("页面Load触发");
		},

		onShow() {
			console.log("页面被触发了吗");
			var app = getApp().globalData
			if(app.shareFood!=null){
				//全局变量中的食材信息
				this.shareFood.foodList = app.shareFood.foodList;
				if (this.shareFood.foodList.length <= 0) {
					this.shareFood.foodList = []
				}
			}
			

		},
		
	

		methods: {
			//选择照片
			chooseImage() {
				uni.showLoading({
					title:"照片上传中"
				})
				uni.chooseImage({
					count: 1, // 最多可以选择的图片张数
					sizeType: ['original', 'compressed'], // 可以指定是原图还是压缩图
					sourceType: ['album', 'camera'], // 可以指定来源是相册还是相机
					success: (res) => {
						const tempFilePaths = res.tempFilePaths;
						console.log("选择照片", tempFilePaths);
						this.uploadImage(tempFilePaths[0]);
					},
				});
			},
			//上传照片
			uploadImage(filePath) {
				var app = getApp().globalData
				uni.uploadFile({
					url: app.baseUrl + '/qiniuUpload/uploadImg', // 你的七牛云上传地址
					filePath: filePath,
					name: 'file',
					success: (res) => {
						console.log("文件上传成功",res);
						if (res.statusCode != 200) {
							uni.showToast({
								icon: 'none',
								title: "照片上传失败,请重新尝试"
							})
						}
						this.shareFood.recipeSharingImage = res.data
						uni.hideLoading()
					},
					fail(err) {
						console.log("文件上传失败", err);
						uni.showToast({
							icon: 'none',
							title: "照片上传失败,请重新尝试"
						})
					}
				});
			},
			
			//输入饮食标题(计算字符串长度)
			inputFoodTitle(){
				this.inputSize = this.shareFood.recipeSharingTitle.length
			},
			
			//餐食类型(1:早餐 2:午餐 3:晚餐)
			selectEatingType(){
				console.log("原餐食类型",this.foodType);
				if(this.foodType=="早餐"){
					this.shareFood.recipeSharingType = 1
				}else if(this.foodType=="午餐"){
					this.shareFood.recipeSharingType = 2
				}else if(this.foodType =="晚餐"){
					this.shareFood.recipeSharingType = 3
				}
				console.log("餐食类型",this.shareFood.recipeSharingType);
			},
			
			
			
			//添加包含的食物
			addfood() {
				//将饮食分享数据保存到全局变量中
				var app = getApp().globalData
				app.shareFood = this.shareFood
				
				uni.navigateTo({
					url: '/pages/MealQainhome/community/addfood'
				});
			},
			
			//删除包含的食物中某个食物
			deleteIncludeFood(index){
				console.log("要删除的下标",index);
				this.shareFood.foodList.splice(index,1)
			},
			
			//跳转到社区页
			goCommunity(){
				//清空全局变量内容
				var app = getApp().globalData
				app.shareFood = null
				uni.reLaunch({
					url:'/pages/MealQainhome/community/community'
				})
			},
			
			//计算卡路里+碳水化合物+脂肪+蛋白质
			caluateEle(){
				//获取全部食材信息
				const foodList = this.shareFood.foodList
				var Calories = 0; //卡路里
				var Carbs = 0; //碳水化合物
				var Fat = 0; //脂肪
				var Protein = 0; //蛋白质
				foodList.forEach((item)=>{
					Calories = Calories + ((item.foodinfo.foodCalories)/100)*(Number(item.foodGrams));
					Carbs = Carbs + ((item.foodinfo.foodCarbs)/100)*(Number(item.foodGrams));
					Fat = Fat + ((item.foodinfo.foodFat)/100)*(Number(item.foodGrams));
					Protein = Protein + ((item.foodinfo.foodProtein)/100)*(Number(item.foodGrams))
				})
				//添加
				this.shareFood.includeCalorie = Calories.toFixed(1)
				this.shareFood.includeCarbs = Carbs.toFixed(1)
				this.shareFood.includeFat = Fat.toFixed(1)
				this.shareFood.includeProtein = Protein.toFixed(1)
			
			},
			
			//发布
			publish(){
				uni.showLoading({
					title:"发布中"
				})
				//进行餐食类型转换
				this.selectEatingType()
				//进行卡路里+碳水化合物+脂肪+蛋白质计算
				this.caluateEle()
				//获取userId
				var app = getApp().globalData
				console.log("获取userId",app.userInfo);
				this.shareFood.userId = app.userInfo.userId
				//添加饮食分享
				if(this.shareFood.foodList.length<=0||this.shareFood.includeCalorie <0 || this.shareFood.includeCarbs <0 || this.shareFood.includeFat <0 || this.shareFood.includeProtein <0 || this.shareFood.recipeSharingImage == "" || this.shareFood.recipeSharingTitle == "",this.shareFood.recipeSharingType==0 || this.shareFood.userId==0){
					uni.showToast({
						icon:"error",
						title:"内容填写不全,不可发布"
					})
				}else{
					console.log("可以发布==>",this.shareFood);
					addRecipeSharing(this.shareFood).then((res)=>{
						console.log("发布成功",res);
						uni.hideLoading()
						var app = getApp().globalData
						app.shareFood = null
						uni.reLaunch({
							url:'/pages/MealQainhome/community/community'
						})
					})
					.catch((err)=>{
						console.log("发布失败",err);
					})
				}
				
			}
		}
	}
</script>

<style>
	uni-page-head .uni-page-head__title {
		font-size: 45rpx !important;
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
	
	/* 任务栏 */
	.topBox{
		/* border: 1px solid red; */
		display: flex;
		padding: 10rpx;
		margin-top: 20rpx;
	}
	.topImageBox{
		
	}
	.topImage{
		width: 60rpx;
		height: 60rpx;
		margin-top: 10rpx;
	}
	.topTitle{
		/* border: 1px solid red; */
		width: 80%;
		font-size: 40rpx;
		line-height: 90rpx;
		letter-spacing: 4rpx;
		text-align: center;
	}

	/* 饮食分享信息框 */
	.shareInfoModule {
		border: 2px solid #797979;
		width: 85%;
		padding: 20rpx;
		margin: 0 auto;
		background-color: white;
		margin-top: 50rpx;
		border-radius: 20rpx;
	}

	/* 照片 */
	.uploadImageBox {
		width: 95%;
		margin: 0 auto;
		margin-top: 20rpx;
		/* border: 1px solid red; */
		display: flex;
		justify-content: space-between;
	}

	.uploadImgText {
		font-size: 35rpx;
		letter-spacing: 4rpx;
		margin-top: 10rpx;
	}

	.uploadImgBox {}

	.uploadImg {
		width: 120rpx;
		height: 120rpx;
	}

	/* 饮食主题 */
	.titleBox {
		width: 95%;
		margin: 0 auto;
		margin-top: 10rpx;
		/* border: 1px solid red; */

	}

	.titleText {
		font-size: 35rpx;
		letter-spacing: 4rpx;
		margin-top: 10rpx;
	}

	.titleInputBox {
		border: 1px solid #dcdfe6;
		padding: 10rpx;
		border-radius: 10rpx;
		margin-top: 20rpx;
		display: flex;
		justify-content: space-between;
	}

	.titleInput {
		/* border: 1px solid red; */
		width: 80%;
		padding-left: 10rpx;
		letter-spacing: 4rpx;
	}

	.titleInputLimit {
		color: #797979;
		margin-right: 10rpx;
	}

	/* 餐食类型 */
	.mealTypeBox {
		width: 95%;
		margin: 0 auto;
		/* margin-top: 10rpx; */
	}

	.mealTypeText {
		font-size: 35rpx;
		letter-spacing: 4rpx;
		padding: 10rpx;
		margin-left: -24rpx;
		/* border: 1px solid red; */
	}

	.example-body {
		width: 50%;
		/* border: 1px solid red; */
		/* margin: 0 auto; */
		margin-left: 25rpx;
		/* padding: 12px 12rpx 12rpx 10rpx; */


	}

	/* 包含食材信息框 */
	.foodInfoModule {
		border: 2px solid #797979;
		width: 85%;
		padding: 20rpx;
		margin: 0 auto;
		background-color: white;
		margin-top: 60rpx;
		border-radius: 20rpx;
	}

	/* 标题 */
	.foodInfoTitle {
		font-size: 35rpx;
		letter-spacing: 4rpx;
		padding: 10rpx;
	}

	/* 添加栏 */
	.foodInfoAddBox {
		border: 2px dashed #909090;
		width: 90%;
		margin: 0 auto;
		margin-top: 30rpx;
		text-align: center;
		height: 60rpx;
		font-size: 45rpx;
		border-radius: 20rpx;
		line-height: 60rpx;
	}

	/* 添加项 */
	.foodItemBox {
		border-bottom: 1px solid #797979;
		width: 90%;
		margin: 0 auto;
		margin-top: 30rpx;
		display: flex;
		justify-content: space-between;
	}

	.foodItemLeft {
		/* border: 1px solid red; */
		width: 80%;
		display: flex;
	}

	.foodImageBox {}

	.foodImg {
		/* border: 1px solid red; */
		border-radius: 20rpx;
		width: 120rpx;
		height: 120rpx;
	}

	.foodInfoDetailBox {
		width: 40%;
		margin-left: 20rpx;
		margin-top: 20rpx;
		/* border: 1px solid red; */
	}

		border: 1px solid red;
	.foodName {
		margin-top: 10rpx;
		font-size: 35rpx;
		letter-spacing: 4rpx;
	}

	.foodG {
		margin-top: 15rpx;
		color: #797979;
	}

	.foodItemRight {
		/* border: 1px solid red; */
	}

	.deleteIcon {
		margin-top: 40rpx;
		margin-right: 30rpx;
		width: 45rpx;
		height: 50rpx;
	}
	
	/* 发布按钮 */
	.publishText{
		/* border: 1px solid red; */
		width: 70%;
		color: white;
		font-size: 34rpx;
		letter-spacing: 8rpx;
		text-align: center;
		padding: 10rpx;
		border-radius: 15rpx;
		margin: 0 auto;
		margin-top: 60rpx;
		background-color: #fdbd42;
	}
</style>