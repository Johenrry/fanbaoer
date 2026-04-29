<template>
	<view>
		<!-- 问题框 -->
		<view class="questionBox" >
			<!-- 题目 -->
			<view class="questionTitle">{{nowTopicInfo.topicName}}</view>
			<!-- 选项 -->
			<view class="optionModule">
				<view class="optionBox" 
				v-for="(item,index) in nowTopicInfo.optionList" 
				:key="index" 
				:class="{ selected: selectedOption === index }"
				@click="selectOption(index)"
				>
					<view class="optionText">{{item.option.optionContent}}</view>
				</view>
			</view>
		</view>
		<view class="nextStep" @click="GoResultPage()">下一步</view>
	</view>
</template>

<script>
	import { getAllPersonTopic } from '../../../api/answerpage';
	export default {
		data() {
			return {
				topicList:[],//题目信息
				nowTopicInfo:{},
				nowTopicNum:0, //当前题目
				selectedOption: -1, // 选中的选项
				obj:{
					selectedList:[],//用户已选中项
					userHadit:{
						userActivityLevel:'', //活动水平
						userEatHabit:'', //饮食习惯
						userTarget:'', //目标
						userTargetType:0,//目标类型 1:减肥2:更健康3:身体排毒4:更有活力
					}
				},
			}
		},

		onLoad() {
			//判断 accountId 是否存在
			if(getApp().globalData.personalAnswerInfo.accountId ==0 || getApp().globalData.personalAnswerInfo.accountId ==null) {
				uni.showToast({
					icon:'none',
					title:"请重新填写"
				})
				uni.reLaunch({
					url:'/pages/start/personaltest/question1'
				})
			}else{
				//获取全部
				this.getAllPersonTopic()
			}
		},

		onShow() {

		},


		methods: {
			//获取全部 个人测评 类的 题目信息
			getAllPersonTopic(){
				getAllPersonTopic().then((res)=>{
					console.log("获取全部个人测评题目信息成功",res);
					if(res.data.code ==200){
						this.topicList = res.data.data
						this.nowTopicInfo = this.topicList[this.nowTopicNum]
					}
				}).catch((err)=>{
					console.log("获取全部个人测评题目信息失败",err);
				})
			},
			
			//下一道题 || 生成结果
			GoResultPage(){
				console.log("用户是否选择",this.selectedOption);
				if(this.selectedOption==-1){
					//用户没有选择
					uni.showToast({
						icon:"error",
						title:"请选择,再下一步"
					})
				}else{
					//保存答案
					var selectItem ={
						optionId:this.nowTopicInfo.optionList[this.selectedOption].option.optionId,
						topicId:this.nowTopicInfo.topicId
					}
					console.log("用户已选择",selectItem);
					this.obj.selectedList.push(selectItem)
					console.log("已选的题目列表",this.obj.selectedList);
					if(this.nowTopicNum==0){
						//达成目标
						this.obj.userHadit.userTarget = this.nowTopicInfo.optionList[this.selectedOption].option.optionContent
						const userTarget =this.nowTopicInfo.optionList[this.selectedOption].option.optionContent
						if(userTarget == "减肥"){
							this.obj.userHadit.userTargetType = 1
						}else if(userTarget == "更健康"){
							this.obj.userHadit.userTargetType = 2
						}else if(userTarget == "身体排毒"){
							this.obj.userHadit.userTargetType = 3
						}else if(userTarget == "更有活力"){
							this.obj.userHadit.userTargetType = 4
						}
					}else if(this.nowTopicNum==1){
						//饮食习惯
						this.obj.userHadit.userEatHabit = this.nowTopicInfo.optionList[this.selectedOption].option.optionContent
					}else if(this.nowTopicNum==2){
						//每日活动量
						this.obj.userHadit.userActivityLevel = this.nowTopicInfo.optionList[this.selectedOption].option.optionContent
					}
					
					this.nowTopicNum = this.nowTopicNum + 1;
					//判断是否答完题目
					if(this.nowTopicNum<=this.topicList.length-1){
						this.selectedOption = -1
						console.log("下一题",this.obj);
						//没有答完题目	
						this.nowTopicInfo = this.topicList[this.nowTopicNum]
					}else{
						//答完题目
						//存入 全局变量中
						getApp().globalData.personalAnswerInfo.selectedList = this.obj.selectedList
						getApp().globalData.personalAnswerInfo.userHadit = this.obj.userHadit
						console.log("答完题目",getApp().globalData.personalAnswerInfo);
						uni.reLaunch({
							url:'../../start/personaltest/results'
						})
					}
				}
			},
			 selectOption(index) {
			      this.selectedOption = index;
				  //获取选中项信息
				  console.log("题目id",this.nowTopicInfo.topicId);
				  console.log("选项内容",this.nowTopicInfo.optionList[index].option.optionContent);
				  console.log("选项id",this.nowTopicInfo.optionList[index].option.optionId);
			
			    },
			
			
			
		}
	}
</script>

<style>
	page{
		width: 100%;
		height: 100%;
	}
	
	
	
	/* 问题框 */
	.questionBox{
		position: absolute;
		height: 75%;
		top: 40%;
		left: 50%;
		transform: translate(-50%,-45%);
		/* border: 1px solid red; */
		background-color: white;
		width: 80%;
		border-radius: 30rpx;
		box-shadow: 0rpx 3px 6px #c1c1c1;
		
		
	}

	/* 题目 */
	.questionTitle{
		/* border: 1px solid red; */
		text-align: center;
		margin-top: 80rpx;
		letter-spacing: 4rpx;
		font-size: 38rpx;
	}
	/* 选项 */
	.optionModule{
		position: absolute;
		height: 65%;
		top: 40%;
		left: 50%;
		transform: translate(-50%,-45%);
		/* border: 1px solid red; */
		width: 80%;
		margin: 0 auto;
		margin-top: 10rpx;
	}
	.optionBox{
		/* border: 1px solid red; */
		text-align: center;
		letter-spacing: 4rpx;
		font-size: 34rpx;
		margin-top: 110rpx;
		padding: 14rpx;
		border-radius: 18rpx;
		background-color: #ebecee;
	}
	.optionBox.selected {
	  background-color: #93bfe3; /* 选中后的颜色 */
	  color: white;
	}

	.optionText{
		
	}
	
	/* 下一步 */
	.nextStep{
		/* border: 1px solid red; */
		width: 65%;
		height: 75rpx;
		line-height: 75rpx;
		border-radius: 18rpx;
		color: white;
		background-color: #f77a0d;
		position: absolute;
		text-align: center;
		top: 87%;
		left: 20%;
		font-size: 34rpx;
		letter-spacing: 4rpx;
	}
</style>