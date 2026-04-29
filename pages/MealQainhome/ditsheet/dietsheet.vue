<template>
  <view>
    <view class="water">
      <!-- 今日饮水标题 -->
      <view class="water_day">
        <img src="@/static/water_cup.png" alt="" class="water_img" />
        <view class="water_day_lift">
          <view class="water_day_lift_t" style="display: flex;">
            <view style="font-size: 24rpx;padding-top: 4px;">今日饮水</view>
            <view class="water_new">{{ drinkwater }}ml</view>
            <view style="padding-left: 10rpx; font-size: 30rpx;">/2000ml</view>
          </view>
          <view class="water_day_lift_b">小可爱，今天也要记得喝水哦。保持水润才能更美丽！</view>
        </view>
      </view>
      <view class="water_roll">
        <!-- 水球 -->
        <demo-block title="自定义" style="display: flex; justify-content: center;">
          <l-liquid class="bg" :percent="modelVale1" :current="modelVale1">
            <text class="text">{{ modelVale1 }}<text class="unit">%</text></text>
          </l-liquid>
        </demo-block>
        <!-- 切换喝水量的下拉菜单 -->
        <view class="container">
          <view class="container_caozuo">
            <img src="@/static/water.png" alt="" class="container_img" />
            <view class="selected-capacity">{{ selectedCapacity }}</view>
            <view class="button" @click="showPicker = true">切换</view>
          </view>
          <capacity-picker v-if="showPicker" @close="showPicker = false" @confirm="selectCapacity" />
        </view>
        <view class="button_jilu" @click="recordWater">记录喝水</view>
      </view>
    </view>
  </view>
</template>

<script>
import { ref, reactive, onMounted } from 'vue';
// 调用自定义下拉菜单
import CapacityPicker from '@/components/CapacityPicker/CapacityPicker.vue';
// 调用接口
import { getDrinkingRecordByUserId, addDrinkingRecord, updateDrinkingRecord } from '@/api/water.js';

export default {
  components: {
    CapacityPicker,
  },
  setup() {
    const showPicker = ref(false);
    const selectedCapacity = ref('');
    const drinkingRecords = ref([]);
    const drinkwaterid = ref('');
    const drinkwater = ref(0);
    const modelVale1 = ref(0);

    // 获取系统时间的函数
    const getTodayDate = () => {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, '0');
      const dd = String(today.getDate()).padStart(2, '0');
      return `${yyyy}-${mm}-${dd}`;
    };

    const fetchAndInitializeData = async () => {
      try {
        // 获取饮水记录
        const response = await getDrinkingRecordByUserId(1);
        drinkingRecords.value = response.data;
        console.log(drinkingRecords.value);

        const todayDate = getTodayDate();
        const todayRecord = drinkingRecords.value.data.find(record => record.drinkingDay === todayDate);
        // 如果时间相同则直接获取，如果不同则先添加
        if (todayRecord) {
          drinkwater.value = todayRecord.drinkingAmount;
          drinkwaterid.value = todayRecord.dringkingRecordId;
          modelVale1.value = Math.round((drinkwater.value / 2000) * 100);
          console.log(drinkwater.value);
          console.log(modelVale1.value);
        } else {
          // 如果没有今天的记录，调用增加的接口
          const newRecord = {
            userId: 1,
            drinkingDay: todayDate,
            drinkingAmount: 0 // 初始喝水量为0
          };
          const addResponse = await addDrinkingRecord(newRecord);
          drinkingRecords.value.push(addResponse.data);
          drinkwater.value = 0; // 初始化当天喝水量为0
          modelVale1.value = 0; // 初始化百分比为0
          console.log('New drinking record added:', addResponse.data);
        }
      } catch (error) {
        console.error("Failed to fetch drinking records:", error);
      }
    };

    onMounted(() => {
      fetchAndInitializeData();
    });

    const selectCapacity = (capacity) => {
      selectedCapacity.value = capacity;
      console.log(selectedCapacity.value);
      showPicker.value = false;
    };

    // 点击“记录喝水”按钮时的操作
    const recordWater = async () => {
      try {
        // 假设选择的喝水量为 selectedCapacity.value
        const selectedAmount = parseInt(selectedCapacity.value);  // 将选择的容量转换为整数
        
        // 更新总喝水量和百分比
        drinkwater.value += selectedAmount;
		if (drinkwater.value >= 2000) {
		          drinkwater.value = 2000;
		          modelVale1.value = 100;
				  
		          alert("亲，你已完成今日饮水计划。");
		        } else {
		          modelVale1.value = Math.round((drinkwater.value / 2000) * 100);
		        }
		
        // 准备更新数据的对象
        const updateData = {
          userId: 1,  // 假设用户ID为1
          dringkingRecordId: drinkwaterid.value,
          drinkingDay: getTodayDate(),
          drinkingAmount: drinkwater.value
        };

        // 调用更新数据的接口
        const updateResponse = await updateDrinkingRecord(updateData);
        console.log("喝水记录已更新:", updateResponse.data);

      } catch (error) {
        console.error("记录喝水失败:", error);
      }
    };

    return {
      showPicker,
      selectedCapacity,
      selectCapacity,
      recordWater,  // 将记录喝水的方法暴露出去
      drinkingRecords,
      drinkwaterid,
      drinkwater,
      modelVale1
    };
  },
};
</script>

<style>
	.water {
		width: 86%;
		margin-left: 8%;
		margin-top: 30rpx;
		background-color: white;
		border-radius: 20rpx;
		box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
		/* 阴影效果 */
		padding-bottom: 30rpx;
	}

	.water_day {
		display: flex;
		width: 86%;
		background-color: #eeeeee;
		position: relative;
		top: 30rpx;
		margin-left: 8%;
		border-radius: 10rpx;
		box-shadow: 0 4px 8px rgba(215, 215, 215, 0.2);
	}

	.water_img {
		width: 100rpx;
		height: 100rpx;
		margin-left: 10rpx;
	}

	.water_day_lift {
		padding-top: 10rpx;
	}

	.water_new {
		color: red;
		font-size: 30rpx;
		padding-left: 6rpx;
		font-weight: 600;
	}

	.water_day_lift_t {
		letter-spacing: 5rpx;
	}

	.water_day_lift_b {
		font-size: 16rpx;
		padding-bottom: 15rpx;
		padding-top: 5rpx;
	}

	.water_roll {
		margin-top: 60rpx;
	}



	.text {
		font-size: 50rpx;
		font-weight: 600;
		color: white;
		text-shadow: 0 0 20rpx rgba(0, 0, 0, 0.4);
	}

	.unit {
		font-size: 0.5em;
	}

	.bg {
		--l-liquid-bg-color: radial-gradient(rgba(0, 0, 0, 0) 40%, #1677ff 200%);
	}

	.custom {
		--l-liquid-border-radius: 20px;
		--l-liquid-inner-border-radius: 10px;
		--l-liquid-wave-color: linear-gradient(0deg, blue 0%, #fa6419 100%);
		--l-liquid-border-color: #5221b5;
	}


	.container {
		display: flex;
		/* flex-direction: column; */
		align-items: center;
		justify-content: right;
		height: 100rpx;
		margin-top: 20rpx;
		letter-spacing: 5rpx;
	}

	.container_caozuo {
		display: flex;
		padding: 15rpx;
		background-color: #cbe0f5;
		font-size: 16rpx;
		border-radius: 10rpx;
		margin-right: 25rpx;
	}

	.container_img {
		width: 25rpx;
		height: 25rpx;
		margin-right: 10rpx;
	}

	.button {
		margin-left: 25rpx;
	}

	.selected-capacity {}

	.button_jilu {
		border: 1px solid rebeccapurple;
		text-align: center;
		letter-spacing: 5rpx;
		font-size: 30rpx;
		color: white;
		background-color: #a7f0d0;
		padding-top: 15rpx;
		padding-bottom: 15rpx;
		width: 90%;
		margin-left: 5%;
		border-radius: 10rpx;
	}
</style>