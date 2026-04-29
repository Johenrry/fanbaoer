<template>
	<view>
		<!-- 饮水记录 -->
		<view class="drinkRecordBox">
			<!-- 表头 -->
			<view class="drinkRecordTitle">饮水记录</view>
			<!-- 折线图 -->
			<view class="dringkLineChart">
				<qiun-data-charts type="line" :opts="opts" :chartData="chartData" />
			</view>
			<!-- 统计数据 -->
			<view class="allDringDataBox">
				<!-- 达标天数 -->
				<view class="reachDayBox">
					<view class="reachDayNum">0天</view>
					<view class="reachDayText">达标天数</view>
				</view>
				<!-- 近七天饮水平均值 -->
				<view class="dringkAvaBox">
					<view class="dringkAvaNum">1000ml</view>
					<view class="dringkAvaText">近7天饮水平均值</view>
				</view>
			</view>
			<!-- 小贴士 -->
			<view class="drinkTipBox">
				<!-- 题目 -->
				<view class="drinkTipTitle">小贴士</view>
				<view class="drinkTipContent">
					下周饮水小目标

					每天喝1200ml水 🌊
					鼓励喝水的小贴士

					每次多喝一小杯，比如每次多加50ml，很快你就会习惯啦！🍹
					随身带着可爱的水瓶，提醒自己多喝水！🍼
					可以加点柠檬片或薄荷叶，让喝水更有趣！🍋🍃
					多喝水会让你皮肤水润、消化更好、感觉更有活力！🌟 你已经很棒了，只需要再努力一点点，相信你一定可以做到的！加油！💪💧😊
				</view>
			</view>
		</view>
		<!-- 饮食记录 -->
		<view class="eatingRecordBox">
			<!-- 题目 -->
			<view class="eatingTitle">饮食记录</view>
			<!-- 碳水折线图 -->
				<view class="carbsLineChart">
					<qiun-data-charts type="line" :opts="opts" :chartData="includeCarbs" />
				</view>
			<!-- 脂肪折线图 -->
			<view class="fatLineChart">
				<qiun-data-charts type="line" :opts="opts" :chartData="includeFat" />
			</view>
			<!-- 蛋白质折线图 -->
			<view class="proteinLineChart">
				<qiun-data-charts type="line" :opts="opts" :chartData="includeProtein" />
			</view>
			<!-- 小建议 -->
			<view class="eatAdviceBox">
				<!-- 题目 -->
				<view class="eatAdviceTitle">小建议</view>
				<view class="eatAdviceContent">
					下周，你可以尝试每天摄入120-130克碳水化合物，帮助身体排毒并保持健康。多吃全谷物如糙米、全麦面包和燕麦片，它们不仅含有丰富的碳水化合物，还有大量的纤维，有助于排毒。🌾🍞
					
					加入更多的蔬菜和水果如菠菜、蓝莓和苹果，这些天然食物含有抗氧化剂，帮助身体排出毒素。🍏🍓🥦
					
					选择健康的蛋白质如鸡胸肉、鱼和豆类，它们可以搭配碳水化合物，提供全面的营养。🍗🐟
					
					避免加工食品和高糖食物，这些食物可能会增加不必要的热量和添加剂，选择天然、全食物更有助于身体健康。🚫🍭
					
					多喝水，每天至少8杯，保持身体水分充足，帮助排毒。💧
					
					你已经做得很棒了，相信你一定可以做到这一点，加油！🌟💪😊
				</view>
			</view>
		</view>
		<view style="height: 100rpx;"></view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				chartData: {}, //摄入卡路里
				includeCarbs:{}, //摄入碳水
				includeFat:{}, //摄入脂肪
				includeProtein:{},//摄入蛋白质
				opts: {
					color: ["#1890FF", "#91CB74", "#FAC858", "#EE6666", "#73C0DE", "#3CA272", "#FC8452", "#9A60B4",
						"#ea7ccc"
					],
					padding: [15, 10, 0, 10],
					enableScroll: false,
					legend: {},
					xAxis: {
						disableGrid: true
					},
					yAxis: {
						gridType: "dash",
						dashLength: 2
					},
					extra: {
						line: {
							type: "straight",
							width: 2,
							activeType: "hollow"
						}
					}
				}
			};
		},
		onReady() {
			this.getServerData();
		},
		methods: {
			getServerData() {
				//模拟从服务器获取数据时的延时
				setTimeout(() => {
					//模拟服务器返回数据，如果数据格式和标准格式不同，需自行按下面的格式拼接
					let res = {
						categories: ["2018", "2019", "2020", "2021", "2022", "2023"],
						series: [{
							name: "一周饮水量",
							data: [100, 80, 95, 150, 112, 132] // ml 
						}]
					};
					
					let includeCarbs = {
						categories: ["2018", "2019", "2020", "2021", "2022", "2023"],
						series: [{
							name: "一周摄入碳水",
							data: [100, 80, 95, 150, 112, 132]
						}]
					};
					
					let includeFat = {
						categories: ["2018", "2019", "2020", "2021", "2022", "2023"],
						series: [{
							name: "一周摄入脂肪",
							data: [100, 80, 95, 150, 112, 132]
						}]
					};
					
					let includeProtein = {
						categories: ["2018", "2019", "2020", "2021", "2022", "2023"],
						series: [{
							name: "一周摄入蛋白质",
							data: [100, 80, 95, 150, 112, 132]
						}]
					};
					this.chartData = JSON.parse(JSON.stringify(res));
					this.includeCarbs = JSON.parse(JSON.stringify(includeCarbs));
					this.includeFat = JSON.parse(JSON.stringify(includeFat));
					this.includeProtein = JSON.parse(JSON.stringify(includeProtein));
					
				}, 500);
			},

		}
	}
</script>

<style>
	uni-page-head .uni-page-head__title {
		font-size: 38rpx !important;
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

	/* 饮水记录 */
	.drinkRecordBox {
		border: 2px solid #797979;
		width: 85%;
		margin: 0 auto;
		margin-top: 20rpx;
		background-color: white;
		border-radius: 20rpx;
		padding: 20rpx;
	}

	/* 表头 */
	.drinkRecordTitle {
		/* border: 1px solid red; */
		padding: 10rpx;
		letter-spacing: 4rpx;
		font-size: 35rpx;
	}

	/* 折线图 */
	.dringkLineChart {
		/* border: 1px solid red; */
		width: 100%;
		height: 400rpx;
		margin-left: -20rpx;
		margin-top: 50rpx;
	}

	/* 统计数据 */
	.allDringDataBox {
		border: 2px solid #797979;
		margin-top: 40rpx;
		border-radius: 15rpx;
		display: flex;
		justify-content: space-around;
		text-align: center;
		height: 180rpx;
	}

	/* 达标天数 */
	.reachDayBox {
		width: 30%;
		/* border: 1px solid red; */
	}

	.reachDayNum {
		font-size: 34rpx;
		letter-spacing: 4rpx;
		margin-top: 35rpx;
	}

	.reachDayText {
		font-size: 34rpx;
		letter-spacing: 4rpx;
		margin-top: 20rpx;
	}

	/* 近七天饮水平均值 */
	.dringkAvaBox {
		width: 50%;
		/* border: 1px solid red; */
	}

	.dringkAvaNum {
		font-size: 34rpx;
		letter-spacing: 4rpx;
		margin-top: 35rpx;
	}

	.dringkAvaText {
		font-size: 34rpx;
		letter-spacing: 4rpx;
		margin-top: 20rpx;
	}

	/* 小贴士 */
	.drinkTipBox {
		margin-top: 50rpx;
		border: 2px solid #797979;
		margin-top: 40rpx;
		border-radius: 15rpx;
		padding: 20rpx;
	}

	.drinkTipTitle {
		padding: 10rpx;
		letter-spacing: 4rpx;
		font-size: 35rpx;
	}

	.drinkTipContent {
		padding: 10rpx 20rpx 20rpx 20rpx;
		letter-spacing: 4rpx;
		
	}
	
	/* 饮食记录 */
	.eatingRecordBox{
		border: 2px solid #797979;
		width: 85%;
		margin: 0 auto;
		margin-top: 20rpx;
		background-color: white;
		border-radius: 20rpx;
		padding: 20rpx;
	}
	/* 题目 */
	.eatingTitle{
		padding: 10rpx;
		letter-spacing: 4rpx;
		font-size: 35rpx;
	}
	/* 碳水折线图 */
	.carbsLineChart{
		padding: 40rpx 40rpx 20rpx 10rpx;
		border: 2px solid #797979;
		/* margin-left: -20rpx; */
		border-radius: 20rpx;
		margin-top: 20rpx;
	}
	/* 脂肪折线图 */
	.fatLineChart{
		padding: 40rpx 40rpx 20rpx 10rpx;
		border: 2px solid #797979;
		/* margin-left: -20rpx; */
		border-radius: 20rpx;
		margin-top: 20rpx;
	}
	/* 蛋白质折线图 */
	.proteinLineChart{
		padding: 40rpx 40rpx 20rpx 10rpx;
		border: 2px solid #797979;
		/* margin-left: -20rpx; */
		border-radius: 20rpx;
		margin-top: 20rpx;
	}
	/* 小建议 */
	.eatAdviceBox{
		margin-top: 50rpx;
		border: 2px solid #797979;
		margin-top: 40rpx;
		border-radius: 15rpx;
		padding: 20rpx;
	}
	/* 题目 */
	.drinkTipTitle{
		padding: 10rpx;
		letter-spacing: 4rpx;
		font-size: 35rpx;
	}
	.eatAdviceContent{
		padding: 10rpx 20rpx 20rpx 20rpx;
		letter-spacing: 4rpx;
	}
</style>