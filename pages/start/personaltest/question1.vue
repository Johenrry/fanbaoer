<template>
	<div>
		<!-- 中间白框 -->
		<div class="questionBox">
			<!-- 标题 -->
			<div class="tipShow">
				生理性别和激素会影响我们的身体代谢方式
			</div>
			<!-- 性别 -->
			<div class="sex">
				<div class="questionTitle">
					你的性别是？
				</div>
				<div class="sex_body">
					<div class="sex_son" :class="{ selected: selectedGender == 0 }" @click="toggleGender('0')">
						<img src="../../../static/man.png" alt="" class="img" />
						<div class="">我是男生</div>
					</div>
					<div class="sex_son" :class="{ selected: selectedGender == 1 }" @click="toggleGender('1')">
						<img src="../../../static/women.png" alt="" class="img" />
						<div class="">我是女生</div>
					</div>
				</div>
			</div>
			<!-- 身高 -->
			<div class="body_zi" @click="openHeightPicker">
				<div class="">你的身高为</div>
				<div class="" style="display: flex;">
					<div class="">{{ selectedHeight }}cm</div>
					<img class="jiantou" src="@/static/jiantou.png" alt="" />
				</div>
			</div>
			<!-- 体重 -->
			<div class="body_zi" @click="openWeightPicker">
				<div class="">你的体重为</div>
				<div class="" style="display: flex;">
					<div class="">{{ selectedWeight }}kg</div>
					<img class="jiantou" src="@/static/jiantou.png" alt="" />
				</div>
			</div>
			<!-- 出生年月 -->
			<div class="body_zi" @click="openDatePicker">
				<div class="">你的出生年月为</div>
				<div class="" style="display: flex;">
					<div class="">{{ selectedDate }}</div>
					<img class="jiantou" src="@/static/jiantou.png" alt="" />
				</div>
			</div>
		</div>
		<!-- 按钮 -->
		<div class="nextStep" @click="nextStep">
			下一步
		</div>
	</div>

	<!-- 身高选择器 -->
	<HeightWeightPicker :isOpen="isHeightPickerOpen" :selectedOption="selectedHeight" :options="heightOptions"
		pickerTitle="选择身高" @confirm="onHeightPickerConfirm" @close="closeHeightPicker"
		@option-selected="updateSelectedHeight" />

	<!-- 体重选择器 -->
	<HeightWeightPicker :isOpen="isWeightPickerOpen" :selectedOption="selectedWeight" :options="weightOptions"
		pickerTitle="选择体重" @confirm="onWeightPickerConfirm" @close="closeWeightPicker"
		@option-selected="updateSelectedWeight" />

	<!-- 日期选择器 -->
	<DatePicker :isOpen="isDatePickerOpen" :selectedDate="selectedDate" pickerTitle="选择出生年月"
		@confirm="onDatePickerConfirm" @close="closeDatePicker" />
</template>

<script>
	import HeightWeightPicker from '@/components/Picker/Picker.vue';
	import DatePicker from '@/components/DatePicker/DatePicker.vue';

	export default {
		components: {
			HeightWeightPicker,
			DatePicker
		},
		data() {
			return {
				isHeightPickerOpen: false,
				isWeightPickerOpen: false,
				isDatePickerOpen: false,
				selectedGender: null, //性别
				selectedHeight: '', //身高
				selectedWeight: '', //体重
				selectedDate: '', //出生年月
				heightOptions: Array.from({
					length: 100
				}, (_, i) => `${150 + i}`),
				weightOptions: Array.from({
					length: 100
				}, (_, i) => `${40 + i}`),
			};
		},
		methods: {
			toggleGender(gender) {
				this.selectedGender = gender;
				console.log('选择的性别是', gender);
			},
			openHeightPicker() {
				this.isHeightPickerOpen = true;
			},
			closeHeightPicker() {
				this.isHeightPickerOpen = false;
			},
			onHeightPickerConfirm(selectedHeight) {
				this.selectedHeight = selectedHeight;
				console.log(this.selectedHeight);
				this.closeHeightPicker();
			},
			updateSelectedHeight(option) {
				this.selectedHeight = option;
			},
			openWeightPicker() {
				this.isWeightPickerOpen = true;
			},
			closeWeightPicker() {
				this.isWeightPickerOpen = false;
			},
			onWeightPickerConfirm(selectedWeight) {
				this.selectedWeight = selectedWeight;
				console.log(this.selectedWeight);
				this.closeWeightPicker();
			},
			updateSelectedWeight(option) {
				this.selectedWeight = option;
			},
			openDatePicker() {
				this.isDatePickerOpen = true;
			},
			closeDatePicker() {
				this.isDatePickerOpen = false;
			},
			onDatePickerConfirm(selectedDate) {
				this.selectedDate = selectedDate;
				this.closeDatePicker();
			},
			nextStep() {
				//判断是否没有选择项
				if (this.selectedGender == null || this.selectedHeight == '' || this.selectedWeight == '' || this
					.selectedDate == '' || getApp().globalData.accountInfo == {}) {
					uni.showToast({
						icon: 'none',
						title: "请将信息填写全"
					})
				} else if(getApp().globalData.accountInfo==null){
					uni.showToast({
						icon:'none',
						title:"请重新登录"
					})
					uni.reLaunch({
						url:'/pages/start/login'
					})
				}else{
					console.log("账户信息",getApp().globalData.accountInfo);
					//账户id
					getApp().globalData.personalAnswerInfo.accountId = getApp().globalData.accountInfo.accountId
					//性别
					getApp().globalData.personalAnswerInfo.gender = this.selectedGender
					//出生年月
					getApp().globalData.personalAnswerInfo.birthday = this.selectedDate
					//身高
					getApp().globalData.personalAnswerInfo.height = this.selectedHeight
					//体重
					getApp().globalData.personalAnswerInfo.weight = this.selectedWeight
					//处理下一步按钮点击逻辑
					uni.navigateTo({
						url: '/pages/start/personaltest/question2'
					})

				}




			}
		}
	};
</script>

<style scoped>
	page {
		width: 100%;
		height: 100%;
	}



	/* 问题框 */
	.questionBox {
		position: absolute;
		height: 70%;
		top: 40%;
		left: 50%;
		transform: translate(-50%, -45%);
		/* border: 1px solid red; */
		background-color: white;
		width: 80%;
		border-radius: 30rpx;
		box-shadow: 0rpx 3px 6px #c1c1c1;


	}

	.tipShow {
		text-align: center;
		margin-top: 50rpx;
		letter-spacing: 4rpx;
		font-size: 20rpx;
		color: #777777;
	}

	/* 题目 */
	.questionTitle {
		/* border: 1px solid red; */
		text-align: center;
		/* margin-top: 10rpx; */
		letter-spacing: 4rpx;
		font-size: 38rpx;
	}

	.button {
		width: 80%;
		margin-left: 10%;
		height: 100rpx;
		border-radius: 30rpx;
		margin-top: 40rpx;
		color: white;
		text-align: center;
		line-height: 100rpx;
		background-color: #f49c0c;
	}

	.title {
		text-align: center;
		position: relative;
		top: 50rpx;
		font-size: 20rpx;
		letter-spacing: 3rpx;
	}

	.sex {
		display: flex;
		flex-direction: column;
		align-items: center;
		position: relative;
		top: 40rpx;
		text-align: center;
		letter-spacing: 3rpx;
	}

	.sex_body {
		display: flex;
		margin-top: 20rpx;
		width: 400rpx;
		justify-content: space-between;
	}

	.sex_son {
		padding: 20rpx;
		border: 1px solid white;
		text-align: center;
		cursor: pointer;
	}

	.sex_son.selected {
		border-color: #f49c0c;
		color: #f49c0c;
	}

	.img {
		width: 100rpx;
		height: 100rpx;
		margin-bottom: 20rpx;
	}


	.body_zi {
		position: relative;
		top: 40rpx;
		margin-top: 50rpx;
		height: 100rpx;
		line-height: 100rpx;
		display: flex;
		justify-content: space-between;
		padding-left: 60rpx;
		padding-right: 60rpx;
		/* border: 1px solid rebeccapurple; */
	}

	.jiantou {
		width: 30rpx;
		height: 30rpx;
		/* border: 1px solid rebeccapurple; */
		margin-top: 35rpx;
		margin-left: 20rpx;
	}

	.nextStep {
		/* border: 1px solid red; */
		width: 65%;
		height: 75rpx;
		line-height: 75rpx;
		border-radius: 18rpx;
		color: white;
		background-color: #f77a0d;
		position: absolute;
		text-align: center;
		top: 85%;
		left: 20%;
		font-size: 34rpx;
		letter-spacing: 4rpx;
	}
</style>