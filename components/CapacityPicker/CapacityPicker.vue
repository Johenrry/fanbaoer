<template>
  <view class="picker-container">
    <view class="picker-backdrop" @click="$emit('close')"></view>
    <view class="picker">
      <view class="title">水杯容量</view>
      <view class="options">
        <view class="option" @click="selectOption('100ml')" :class="{ selected: selectedOption === '100ml' }">100ml</view>
        <view class="option" @click="selectOption('200ml')" :class="{ selected: selectedOption === '200ml' }">200ml</view>
        <view class="option" @click="selectOption('300ml')" :class="{ selected: selectedOption === '300ml' }">300ml</view>
        <view class="option" @click="selectOption('400ml')" :class="{ selected: selectedOption === '400ml' }">400ml</view>
        <view class="option" @click="selectOption('500ml')" :class="{ selected: selectedOption === '500ml' }">500ml</view>
        <input class="option custom" placeholder="自定义" v-model="customCapacity" @focus="selectOption('custom')" />
      </view>
      <view class="confirm" @click="confirmSelection">确定</view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      selectedOption: '',
      customCapacity: '',
    };
  },
  methods: {
    selectOption(option) {
      this.selectedOption = option;
      if (option !== 'custom') {
        this.customCapacity = '';
      }
    },
confirmSelection() {
  if (this.selectedOption === 'custom') {
    this.$emit('confirm', this.customCapacity + 'ml');
  } else {
    this.$emit('confirm', this.selectedOption);
  }
  this.$emit('close');
},
  },
};
</script>

<style>
.picker-container {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: flex-end;
  align-items: flex-end;
}
.picker-backdrop {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: rgba(0, 0, 0, 0.5);
}
.picker {
  width: 100%;
  background-color: white;
  border-radius: 30px 30px 0 0;
  padding: 20px;
  text-align: center;
  z-index: 1; /* 确保菜单在背景层之上 */
}
.title {
  font-size: 18px;
  margin-bottom: 10px;
}
.options {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
}
.option {
  width: 20%;
  padding: 10px;
  margin: 5px;
  border: 1px solid #ccc;
  border-radius: 5px;
  cursor: pointer;
}
.custom {
  width: 20%;
  padding: 10px;
  margin: 5px;
  border: 1px solid #ccc;
  border-radius: 5px;
}
.selected {
  background-color: #cbe0f5;
  color: white;
}
.confirm, .cancel {
  margin-top: 10px;
  padding: 10px 20px;
  border: none;
  border-radius: 20rpx;
  background-color: #a7f0d0;
  color: white;
  cursor: pointer;
  margin-bottom: 60rpx;
}
</style>
