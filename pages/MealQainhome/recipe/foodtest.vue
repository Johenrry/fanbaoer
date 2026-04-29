<template>
	<view>
		<view class="progress-box">
			<progress :percent="percent" show-info active="true" active-mode="forwards" :stroke-width="10"
				activeColor="#009dff" backgroundColor="#f0f0f0"></progress>
		</view>

		<!-- 问题框 -->
		<view class="questionBox">
			<!-- 题目 -->
			<view class="titleBox">
				<view class="questionTitle">{{nowQuestion.topicName}}</view>
				<view class="choiceImageBox">
					<image class="choiceImg" src="../../../static/MultipleChoice.png"
						:style="{ display: isMultipleChoice ? 'block' : 'none' }"></image>
					<image class="choiceImg" src="../../../static/singleChoice.png"
						:style="{ display: isMultipleChoice === false ? 'block' : 'none' }"></image>
				</view>
			</view>

			<!-- 选项 -->
			<view class="optionModule">
				<view class="optionBox" v-for="(item, index) in nowQuestion.optionList" :key="index"
					:class="{ selected: selectedOptions.includes(index) }" @click="toggleOption(index)">
					<view class="optionText">{{ item.option.optionContent }}</view>
				</view>
			</view>
		</view>
		<view class="nextStep" @click="generateMeal()" :style="{ display: orFinsh == true ?'block':'none'}" >
			食谱生成
		</view>
		<view class="nextStep" :style="{ display: orFinsh == false ?'block':'none'}" @click="goNext()">下一题</view>
	</view>
</template>


<script>
	import {
		getAllCustomRequestion
	} from '../../../api/answerpage.js'
	export default {
		data() {
			return {
				percent: 0, //百分比0~100
				customRecipeList: [], //定制食谱问题
				nowQuestion: {}, //当前问题
				nowQuestionNum: 0, //当前问题项
				isMultipleChoice: true, // 判断当前是单选还是多选
				selectedOptions: [], // 用于存储选中的选项索引
				orFinsh:false,//是否答完题目
				obj: {
					allergies: [], //过敏元素
					calorieTarget: "", //卡路里摄入目标
					cookingTime: 0, //制作时间
					dietaryRestrictions: [], //饮食要求
					healthIssues: [], //健康问题
					tastePreferences: [], //口味要求
					userId: 0 //用户id 
				}
			};
		},
		onLoad() {
			this.getAllCustomQuestion()
		},
		methods: {
			//改变进度条进度
			change() {
				this.percent = this.percent + 16
			},
			//获取定制菜谱的问题
			getAllCustomQuestion() {
				getAllCustomRequestion().then((res) => {
						console.log("获取定制菜谱问题成功", res);
						this.customRecipeList = res.data.data
						this.nowQuestion = this.customRecipeList[this.nowQuestionNum]
						//判断题目是单选还是双选
						if (this.nowQuestion.topicAnswerType == 1) {
							//单选
							this.isMultipleChoice = false
						} else if (this.nowQuestion.topicAnswerType == 2) {
							//多选
							this.isMultipleChoice = true
						}
					})
					.catch((err) => {
						console.log("获取定制菜谱问题失败", err);
					})
			},

			//多选时间绑定
			toggleOption(index) {
				if (this.isMultipleChoice) {
					// 多选模式
					const optionIndex = this.selectedOptions.indexOf(index);
					if (optionIndex === -1) {
						// 如果选项不在数组中，添加它
						this.selectedOptions.push(index);
					} else {
						// 如果选项已经在数组中，移除它
						this.selectedOptions.splice(optionIndex, 1);
					}
				} else {
					// 单选模式
					if (this.selectedOptions.includes(index)) {
						// 如果点击的选项已经被选中，取消选择
						this.selectedOptions = [];
					} else {
						// 如果点击的选项未被选中，选中它
						this.selectedOptions = [index];
					}
				}
			},

			//下一题
			goNext() {
				if (this.nowQuestionNum == 0) {
					//判断用户是否选择
					if (this.selectedOptions.length <= 0) {
						uni.showToast({
							icon: 'none',
							title: "请选择后,再进行下一题"
						})
					} else {
						//健康问题
						// console.log("健康问题",this.selectedOptions[0]);
						// console.log(this.nowQuestion.optionList[this.selectedOptions[0]].option.optionContent);
						this.obj.healthIssues.push(this.nowQuestion.optionList[this.selectedOptions[0]].option
							.optionContent)
						console.log("健康问题", this.obj.healthIssues);
						//题目内容更新
						this.contentUpload()
						//初始化选中
						this.initData()
					}
				} else if (this.nowQuestionNum == 1) {
					//判断用户是否选择
					if (this.selectedOptions.length <= 0) {
						uni.showToast({
							icon: 'none',
							title: "请选择后,再进行下一题"
						})
					} else {
						//食物过敏
						// console.log("食物过敏",this.selectedOptions[0]);
						// console.log(this.nowQuestion.optionList[this.selectedOptions[0]].option.optionContent);
						this.obj.allergies.push(this.nowQuestion.optionList[this.selectedOptions[0]].option.optionContent)
						console.log("食物过敏", this.obj.allergies);
						//题目内容更新
						this.contentUpload()
						//初始化选中
						this.initData()
					}
				} else if (this.nowQuestionNum == 2) {
					//特定饮食要求
					//判断用户是否选择
					if (this.selectedOptions.length <= 0) {
						uni.showToast({
							icon: 'none',
							title: "请选择后,再进行下一题"
						})
					} else {
						//特定饮食要求哦
						// console.log("特定饮食要求",this.selectedOptions[0]);
						// console.log(this.nowQuestion.optionList[this.selectedOptions[0]].option.optionContent);
						this.obj.dietaryRestrictions.push(this.nowQuestion.optionList[this.selectedOptions[0]].option
							.optionContent)
						console.log("特定饮食要求", this.obj.dietaryRestrictions);
						//题目内容更新
						this.contentUpload()
						//初始化选中
						this.initData()
					}

				} else if (this.nowQuestionNum == 3) {
					//摄入卡路里目标
					//判断用户是否选择
					if (this.selectedOptions.length <= 0) {
						uni.showToast({
							icon: 'none',
							title: "请选择后,再进行下一题"
						})
					} else {
						//摄入卡路里目标
						// console.log("摄入卡路里目标",this.selectedOptions[0]);
						// console.log(this.nowQuestion.optionList[this.selectedOptions[0]].option.optionContent);
						this.obj.calorieTarget = this.nowQuestion.optionList[this.selectedOptions[0]].option.optionContent
						this.obj.calorieTarget = this.obj.calorieTarget.replace("卡路里", "");
						console.log("摄入卡路里目标", this.obj.calorieTarget);
						//题目内容更新
						this.contentUpload()
						//初始化选中
						this.initData()
					}

				} else if (this.nowQuestionNum == 4) {
					//口味
					//判断用户是否选择
					if (this.selectedOptions.length <= 0) {
						uni.showToast({
							icon: 'none',
							title: "请选择后,再进行下一题"
						})
					} else {
						//口味
						console.log("口味", this.selectedOptions);
						this.selectedOptions.forEach((item, index) => {
							console.log("输出->", this.nowQuestion.optionList[item].option.optionContent);
							this.obj.tastePreferences.push(this.nowQuestion.optionList[item].option.optionContent)

						})
						console.log("口味", this.obj.tastePreferences);
						//题目内容更新
						this.contentUpload()
						//初始化选中
						this.initData()
						this.orFinsh = true
					}
				} 
			},

			//内容更新
			contentUpload() {
				if(this.percent>=80){
					this.percent = 100
				}else{
					this.percent = this.percent + 16
					this.nowQuestionNum = this.nowQuestionNum + 1
					this.nowQuestion = this.customRecipeList[this.nowQuestionNum]
				}
				
			},
			
			//生成食谱
			generateMeal(){
				if (this.nowQuestionNum == 5) {
					
					if (this.selectedOptions.length <= 0) {
						uni.showToast({
							icon: 'none',
							title: "请选择后,再进行下一题"
						})
					}else{
						//制作时间
						// console.log("制作时间",this.selectedOptions[0]);
						// console.log(this.nowQuestion.optionList[this.selectedOptions[0]].option.optionContent);
						// this.obj.cookingTime = this.nowQuestion.optionList[this.selectedOptions[0]]
						const datTime = this.nowQuestion.optionList[this.selectedOptions[0]].option.optionContent
						if(datTime==="少于30分钟"){
								console.log("少于30分钟");
								this.obj.cookingTime = 30
						}else if(datTime==="30-60分钟"){
							console.log("30-60分钟");
							this.obj.cookingTime = 60
						}else if(datTime==="超过1小时"){
							console.log("超过一小时");
							this.obj.cookingTime = 120
						}
						console.log("制作时间", this.obj.cookingTime);
						//题目内容更新
						this.contentUpload()
						//初始化选中
						this.initData()
					}
				}
				//生成完成后 存入 全局变量中
				var app = getApp().globalData
				if(app.userInfo==null){
					uni.showToast({
						icon:'none',
						title:'账户异常,请重新登录'
					})
					uni.reLaunch({
						url:'/pages/start/login'
					})
				}
				this.obj.userId = app.userInfo.userId
				app.customMeal = this.obj
				console.log("obj",app.customMeal);
				//跳转到食谱生成等待页
				uni.redirectTo({
					url:'/pages/MealQainhome/recipe/creating'
				})
				
				
			},

			//重置内容
			initData() {
				//判断题目是单选还是双选
				if (this.nowQuestion.topicAnswerType == 1) {
					//单选
					this.isMultipleChoice = false
				} else if (this.nowQuestion.topicAnswerType == 2) {
					//多选
					this.isMultipleChoice = true
				}
				this.selectedOptions = []
			}
		}
	}
</script>
<style>
	.progress-box {
		width: 85%;
		margin: 0 auto;
		margin-top: 30rpx;
	}

	page {
		width: 100%;
		height: 100vh;
		overflow-x: hidden;
		overflow-y: auto;
		-webkit-overflow-scrolling: touch;
	}

	/* 问题框 */
	.questionBox {
		position: absolute;
		height: 75%;
		top: 43%;
		left: 50%;
		transform: translate(-50%, -45%);
		background-color: white;
		width: 80%;
		border-radius: 30rpx;
		box-shadow: 0rpx 3px 6px #c1c1c1;
		padding: 20rpx;
		/* 增加内边距 */
		overflow: hidden;
		/* 防止溢出 */
	}

	/* 题目 */
	.titleBox {
		justify-content: center;
		display: flex;
	}

	.choiceImg {
		width: 60rpx;
		margin-top: 45rpx;
		margin-left: 20rpx;
		height: 40rpx;
	}

	.questionTitle {
		text-align: center;
		margin-top: 40rpx;
		letter-spacing: 4rpx;
		font-size: 38rpx;
	}

	/* 选项 */
	.optionModule {
		position: absolute;
		height: 75%;
		top: 47%;
		left: 50%;
		transform: translate(-50%, -45%);
		width: 80%;
		margin: 0 auto;
		margin-top: 20rpx;
		overflow-y: auto;
		/* 内容溢出时添加垂直滚动 */
	}

	.optionBox {
		text-align: center;
		letter-spacing: 4rpx;
		font-size: 34rpx;
		margin-top: 60rpx;
		padding: 14rpx;
		border-radius: 18rpx;
		background-color: #ebecee;
		white-space: pre-wrap;
		/* 允许文本换行 */
		word-wrap: break-word;
		/* 打断长单词 */
	}

	.optionBox.selected {
		background-color: #93bfe3;
		color: white;
	}

	/* 下一步 */
	.nextStep {
		width: 65%;
		height: 75rpx;
		line-height: 75rpx;
		border-radius: 18rpx;
		color: white;
		background-color: #f77a0d;
		position: absolute;
		text-align: center;
		top: 89%;
		left: 17.5%;
		font-size: 34rpx;
		letter-spacing: 4rpx;
	}
</style>