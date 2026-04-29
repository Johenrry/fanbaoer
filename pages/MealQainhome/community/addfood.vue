<template>
	<view class="wrapper">
		<!-- 头部 -->
		<view class="topModule">
			<view class="topTitle">选择食材</view>
			<view class="topDay">{{nowDay}}</view>
			<!--输入框 -->
			<view class="topInoputBox">
				<view class="inputBox">
					<image class="searchIcon" src="../../../static/search.png" mode=""></image>
					<input class="searchInput" v-model="searchText" type="text" placeholder="搜索你要添加的食物吧!" />
				</view>
				<view class="searchText" @click="searchBlur()">搜索</view>
			</view>
		</view>


		<!-- 双列分类框 -->
		<view class="container">
			<!-- 左 -->
			<scroll-view class="left-menu" scroll-y="true">
				<view v-for="(category, index) in categories" :key="category.id"
					:class="['menu-item', { active: selectedCategoryId === category.id }]"
					@tap="onCategoryTap(category.id, index)">
					{{ category.name }}
				</view>
			</scroll-view>
			<!-- 右 -->
			<scroll-view class="rightContent" scroll-y="true">
				<view class="rightTitle">{{categoryType}}</view>
				<view v-for="(item, index) in filteredItems" :key="item.id" class="foodItem" @tap="showFoodInfo(item)">
					<view class="foodName">{{ item.foodName }}</view>
					<view class="foodItemG">{{item.foodCalories/1000}}千卡/100克</view>
				</view>
				<!-- <view style="height: 300rpx;"></view> -->
			</scroll-view>

		</view>

		<!-- 遮罩层 -->
		<view v-if="isModalVisible" class="modal-overlay" @click="hideModal"></view>
		<!-- 底部弹框 -->
		<view v-if="isModalVisible" class="modal">
			<view class="modalContent">
				<!-- 标题 -->
				<view class="modalHeader">
					<view class="modalTitle">添加食物</view>
				</view>
				<!-- 上部 -->
				<view class="topmodle">
					<!-- 食材信息 -->
					<view class="topFoodInfoBox">
						<view class="topFoodName">{{ selectedFood.foodName }}</view>
						<view class="topFoodCalories">{{selectedFood.foodCalories/1000}}千卡/100克</view>
					</view>
					<!-- 碳水化合物+蛋白质+脂肪 -->
					<view class="topMiddleBox">
						<!-- 碳水化合物 -->
						<view class="carbsModule">
							<view class="carbsBox">
								<view class="carbsBor"></view>
								<view class="carbsName">碳水化合物</view>
							</view>
							<view class="carbsG">{{ selectedFood.foodCarbs}}克</view>
						</view>
						<!-- 蛋白质 -->
						<view class="proteinModule">
							<view class="proteinBox">
								<view class="proteinBor"></view>
								<view class="proteinName">蛋白质</view>
							</view>
							<view class="proteinG">{{ selectedFood.foodProtein}}克</view>
						</view>
						<!-- 脂肪 -->
						<view class="fatModule">
							<view class="fatBox">
								<view class="fatBor"></view>
								<view class="fatName">脂肪</view>
							</view>
							<view class="fatG">{{ selectedFood.foodFat}}克</view>
						</view>
					</view>
				</view>
				<!-- 下部 -->
				<view class="modalBody">
					<!-- 添加克数 -->
					<view class="addGBox">
						<view class="GName">添加克数</view>
						<view class="addGInputBox">
							<input type="text" class="addGInput" @input="getInputGAndCaluateC()" v-model="obj.foodGrams">
							<view class="addGText">克</view>
						</view>
					</view>
					<!-- 预计卡路里 -->
					<view class="expectCaloriesBox">
						<view class="expectCaloriesText">预计卡路里</view>
						<view class="expectCaloriesNum">{{expectCalar}}千卡</view>
					</view>
				</view>
				<!-- 添加食物按钮 -->
				<view class="addButton" @click="submitAddFood()">
					确定
				</view>
				<view style="height: 40rpx;"></view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		getAllByfoodCategory,
		selectAllFoodByBlur
	} from '../../../api/food.js'
	export default {
		data() {
			return {
				weekdays: ["周日", "周一", "周二", "周三", "周四", "周五", "周六"],
				nowDay: '', //当前时间
				categories: [{
						id: 1,
						name: '早餐'
					},
					{
						id: 2,
						name: '午餐'
					},
					{
						id: 3,
						name: '晚餐'
					}
				],
				categoryType: '早餐', //餐食类型
				selectedCategoryId: 1, //当前选择的餐食类型
				filteredItems: [], //当前选择的餐食类型下的食物信息
				searchText: null, //搜索的内容
				isModalVisible: false, //控制遮罩层
				selectedFood: {},
				inputG:'',//添加食材克数
				expectCalar:'',//预取卡路里
				obj:{
					foodGrams:'', //食材克数
					foodId:'',//食材id
					foodinfo:{},//食材信息
				},
				originFoodList:[],//原来全局变量中食材信息
			}
		},

		onLoad() {
			this.getNowDate(),
			this.loadItems(this.selectedCategoryId);
			//获取原来全局变量中食材信息
			var app = getApp().globalData
			this.originFoodList = app.shareFood.foodList
			console.log("原来全局变量中食材信息=>",this.originFoodList);
		},
		
		onShow() {
			//获取原来全局变量中食材信息
			var app = getApp().globalData
			this.originFoodList = app.shareFood.foodList
			console.log("原来全局变量中食材信息=>",this.originFoodList);
		},
		
		//页面隐藏
		onHide() {
			console.log("选择食材页隐藏");
			//重置食材信息
			this.initAddFoodInfo()
			this.originFoodList=[]
		},

		methods: {
			//获取当前时间+星期
			getNowDate() {
				let date = new Date();
				let dayOfMonth = date.getDate();
				let dayOfWeekIndex = date.getDay();
				let month = date.getMonth() + 1; // 月份从0开始，需要加1
				let year = date.getFullYear();
				this.nowDay = year + "." + month + "." + dayOfMonth + " " + this.weekdays[dayOfWeekIndex]
			},
			//点击时间
			onCategoryTap(id) {
				this.selectedCategoryId = id;
				this.loadItems(id);
				if (id == 1) {
					this.categoryType = "早餐"
				} else if (id == 2) {
					this.categoryType = "午餐"
				} else if (id == 3) {
					this.categoryType = "晚餐"
				}
			},
			//更新食材信息
			loadItems(categoryId) {
				getAllByfoodCategory(categoryId).then((res) => {
					console.log("食物信息获取成功", res);
					this.filteredItems = res.data.data
				}).catch((err) => {
					console.log("食物信息获取失败", err);
				})
			},

			//模糊搜索
			searchBlur() {
				if (this.searchText == null || this.searchText == "") {
					this.selectedCategoryId = 1;
					this.categoryType = "早餐";
					this.loadItems(1)

				} else {
					selectAllFoodByBlur(this.searchText).then((res) => {
						console.log("菜品搜索成功", res.data.data);
						var foodList = []
						foodList = res.data.data
						if (foodList.length <= 0) {
							uni.showToast({
								icon: 'none',
								title: '没有该菜品信息'
							})
						} else {
							this.filteredItems = foodList
						}
					}).catch((err) => {
						console.log("菜品搜索失败", err);
					})
				}
			},

			showFoodInfo(item) {
				this.selectedFood = item;
				this.isModalVisible = true;
				console.log("显示遮罩层");
			},
			hideModal() {
				this.isModalVisible = false;
				this.initAddFoodInfo()
				
			},
			//重置添加食材信息
			initAddFoodInfo(){
				this.obj = {
					foodGrams:'', //食材克数
					foodId:'',//食材id
				}
				this.inputG ='',//添加食材克数
				this.expectCalar =''//预取卡路里
			},
			
			
			//获取食材输入值+计算卡路里
			getInputGAndCaluateC(){
				console.log("食材的卡路里",this.selectedFood.foodCalories/1000);
				console.log("卡路里值",this.obj.foodGrams);
				var caluateCal = ((this.selectedFood.foodCalories/1000)*this.obj.foodGrams).toFixed(1)
				console.log("预计卡路里",caluateCal);
				this.expectCalar =  caluateCal
				this.obj.foodId = this.selectedFood.foodId
				this.obj.foodinfo = this.selectedFood
			},
			
			//点击确认添加食材信息
			submitAddFood(){
				console.log("添加的食材信息为",this.obj);
				if(this.obj.foodGrams == '' || this.obj.foodId=='' || this.obj.foodGrams==0||this.obj.foodId==0){
					uni.showToast({
						icon:"none",
						title:"输入内容不能为空"
					})
					this.hideModal()
				}else{
					//将新添加的食材信息添加到 全局变量中
					var app = getApp().globalData	
					app.shareFood.foodList.push(this.obj)
					uni.navigateBack()
				}
			}
			
			
		}

	}
</script>

<style>
	page {
		width: 100%;
		height: 100%;
		/* 	overflow-x: hidden;
		overflow-y: scroll;
		-webkit-overflow-scrolling: touch; */
	}

	.wrapper {
		position: relative;
		height: 100vh;
		display: flex;
		flex-direction: column;
	}

	/* 头部 */
	.topModule {
		/* border: 1px solid red; */
	}

	.topTitle {
		/* border: 1px solid red; */
		text-align: center;
		font-size: 40rpx;
		letter-spacing: 4rpx;
		margin-top: 40rpx;
	}

	.topDay {
		text-align: center;
		margin-top: 10rpx;
		color: #A9A0A0;
		letter-spacing: 4rpx;
	}

	/* 输入框 */
	.topInoputBox {
		width: 90%;
		height: 50rpx;
		margin: 0 auto;
		background-color: white;
		border: 2px solid #A9A0A0;
		border-radius: 18rpx;
		margin-top: 20rpx;
		padding: 10rpx;
		display: flex;
		justify-content: space-between;
		/* border: 1px solid red; */
	}

	.inputBox {
		display: flex;
	}

	.searchIcon {
		width: 50rpx;
		height: 50rpx;
	}

	.searchInput {
		/* border: 1px solid red; */
		margin-left: 20rpx;
		margin-top: 5rpx;
		letter-spacing: 4rpx;
	}

	.searchText {
		/* border: 1px solid red; */
		height: 50rpx;
		color: ;
		line-height: 50rpx;
		color: #bf4a36;
		text-align: center;
		margin-right: 20rpx;
	}

	/* 双列联动分类 */
	.container {
		margin-top: 50rpx;
		background-color: white;
		display: flex;
		height: 100vh;
	}

	.left-menu {
		width: 22%;
		display: flex;
		border-right: 2px solid #9a9494;
		flex-direction: column;
	}

	.menu-item {
		padding: 20px;
		text-align: center;
		cursor: pointer;
	}

	.menu-item.active {
		color: #f85a59;
	}

	.rightContent {
		width: 75%;
		padding: 10px;
		display: flex;
		flex-direction: column;
		flex-wrap: wrap;
	}

	.rightTitle {
		/* border: 1px solid red; */
		text-align: center;
		font-size: 38rpx;
		letter-spacing: 4rpx;
		color: #767272;
		margin-top: 20rpx;
	}

	.foodItem {
		width: 90%;
		margin: 0 auto;
		margin-top: 10rpx;
		background-color: #fff;
		border-bottom: 1px solid #9a9494;
		padding: 10rpx 10rpx 10rpx 10rpx;
		box-sizing: border-box;
		text-align: center;
		display: flex;
		justify-content: space-between;
	}

	.foodName {
		margin-top: 10px;
	}

	.foodItemG {
		margin-top: 14px;
		color: #9a9494;
		font-size: 24rpx;
	}

	/* 模态框样式 */
	.modal-overlay {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		/* background-color: black; */
		background-color: rgba(0, 0, 0, 0.5);
		z-index: 10;
	}

	.modal {
		position: fixed;
		bottom: 0;
		left: 0;
		width: 100%;
		background-color: #fff;
		z-index: 11;
		border-top-left-radius: 20rpx;
		border-top-right-radius: 20rpx;
	}
	
	/* 底部弹出框 */
	.modalContent {
		padding: 20rpx;
	}
	/* 标题 */
	.modalHeader {
		text-align: center;
	}

	.modalTitle {
		font-size: 36rpx;
		letter-spacing: 4rpx;
		font-weight: bold;
	}
	
	/* 上部 */
	.topmodle{
		margin-top: 20rpx;
	}
	/* 食材信息 */
	.topFoodInfoBox{
		/* border: 1px solid red; */
	}
	.topFoodName{
		font-size: 30rpx;
		letter-spacing: 4rpx;
		
	}
	.topFoodCalories{
		font-size: 24rpx;
		margin-top: 10rpx;
		letter-spacing: 4rpx;
		color: #A9A0A0;
	}
	/* 碳水化合物+蛋白质+脂肪 */
	.topMiddleBox{
		padding: 10rpx 10rpx 20rpx 10rpx;
		border-bottom:2px solid #A9A0A0;
		margin-top: 20rpx;
	}
	/* 碳水化合物 */
	.carbsModule{
		display: flex;
		justify-content: space-between;
	}
	.carbsBox{
		border-left: 2px solid #F85A59;
	}
	.carbsBor{
		
	}
	.carbsName{
		margin-left: 10rpx;
		font-size: 30rpx;
		letter-spacing: 4rpx;
	}
	.carbsG{
		font-size: 30rpx;
		letter-spacing: 4rpx;
	}
	/* 蛋白质 */
	.proteinModule{
		display: flex;
		justify-content: space-between;
		/* border: 1px solid red; */
		margin-top: 20rpx;
	}
	.proteinBox{
			border-left: 2px solid #FC3F9A;
	}
	.proteinBor{
	
	}
	.proteinName{
		margin-left: 10rpx;
		font-size: 30rpx;
		letter-spacing: 4rpx;
	}
	.proteinG{
		font-size: 30rpx;
		letter-spacing: 4rpx;
	}
	/* 脂肪 */
	.fatModule{
		display: flex;
		margin-top: 20rpx;
		justify-content: space-between;
	}
	.fatBox{
			border-left: 2px solid #4AA250;
	}
	.fatBor{
		
	}
	.fatName{
		margin-left: 10rpx;
		font-size: 30rpx;
		letter-spacing: 4rpx;
	}
	.fatG{
		font-size: 30rpx;
		letter-spacing: 4rpx;
	}
	/* 下部 */
	.modalBody {
		margin-top: 20rpx;
		padding: 10rpx;
	}
	/* 添加克数 */
	.addGBox{
		display: flex;
		/* border: 1px solid red; */
		justify-content: space-between;
	}
	.GName{
		font-size: 30rpx;
		letter-spacing: 4rpx;
	}
	.addGInputBox{
		width: 40%;
		/* border: 1px solid red; */
		display: flex;
	}
	.addGInput{
		width: 35%;
		text-align: center;
		margin-left: 160rpx;
		border-bottom: 1px solid #A9A0A0;
	}
	.addGText{
		font-size: 30rpx;
		letter-spacing: 4rpx;
	}
	/* 预计卡路里 */
	.expectCaloriesBox{
		/* border: 1px solid red; */
		margin-top: 20rpx;
		display: flex;
		justify-content: space-between;
	}
	.expectCaloriesText{
		font-size: 30rpx;
		letter-spacing: 4rpx;
	}
	.expectCaloriesNum{
		font-size: 30rpx;
		letter-spacing: 4rpx;
	}
	/* 添加食物按钮 */
	.addButton{
		text-align: center;
		width: 60%;
		margin: 0 auto;
		margin-top: 50rpx;
		background-color: black;
		color: white;
		padding: 10rpx;
		border-radius: 10rpx;
		letter-spacing: 4rpx;
	}
</style>