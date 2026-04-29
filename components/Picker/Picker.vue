<template>
  <div v-if="isOpen" class="picker-container">
    <div class="picker-backdrop" @click="closePicker"></div>
    <div class="picker">
      <div class="title">{{ pickerTitle }}</div>
      <div class="options" ref="optionsList">
        <div class="option" @click="selectOption(option)" v-for="option in options" :key="option" :class="{ selected: selectedOption === option }">
          {{ option }}
        </div>
      </div>
      <div class="confirm" @click="confirmSelection">确定</div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    isOpen: {
      type: Boolean,
      required: true
    },
    selectedOption: {
      type: String,
      required: true
    },
    options: {
      type: Array,
      required: true
    },
    pickerTitle: {
      type: String,
      required: true
    }
  },
  methods: {
    selectOption(option) {
      this.$emit('option-selected', option); // 发送事件通知父组件
    },
    confirmSelection() {
      this.$emit('confirm', this.selectedOption);
      this.closePicker();
    },
    closePicker() {
      this.$emit('close');
    },
    setupScroll() {
      this.$nextTick(() => {
        const pickerHeight = 400; // 自定义选择器高度，根据实际情况调整
        const optionsList = this.$refs.optionsList;
        
        // 如果选择器中的选项高度超过选择器自身的高度，设置滚动条
        if (optionsList && optionsList.scrollHeight > pickerHeight) {
          optionsList.style.overflowY = 'auto';
          optionsList.style.maxHeight = `${pickerHeight - 60}px`; // 留出确定按钮的高度
        }
      });
    }
  },
  mounted() {
    this.setupScroll();
  },
  watch: {
    isOpen(newValue) {
      if (newValue) {
        this.setupScroll();
      }
    }
  }
};
</script>

<style scoped>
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
  height: 650rpx;
  border-radius: 20px 20px 0 0;
  padding: 20px;
  text-align: center;
  z-index: 1;
}

.title {
  font-size: 18px;
  margin-bottom: 10px;
}

.options {
  display: flex;
  flex-wrap: wrap;
  height: 350rpx;
  justify-content: space-around;
}

.option {
  width: 45%;
  padding: 10px;
  margin: 5px;
  border: 1px solid #ccc;
  border-radius: 5px;
  cursor: pointer;
}

.selected {
  background-color: #cbe0f5;
  color: white;
}

.confirm {
  margin-top: 30px;
  padding: 10px 20px;
  border: none;
  border-radius: 20px;
  background-color: #f49c0c;
  color: white;
  cursor: pointer;
}
</style>
