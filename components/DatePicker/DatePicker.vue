<template>
  <div v-if="isOpen" class="picker-container">
    <div class="picker-backdrop" @click="closePicker"></div>
    <div class="picker">
      <div class="title">{{ pickerTitle }}</div>
      <div class="options-container">
        <div class="options" ref="yearList">
          <div class="option" @click="selectYear(option)" v-for="option in years" :key="option" :class="{ selected: selectedYear === option }">
            {{ option }}
          </div>
        </div>
        <div class="options" ref="monthList">
          <div class="option" @click="selectMonth(option)" v-for="option in months" :key="option" :class="{ selected: selectedMonth === option }">
            {{ option }}
          </div>
        </div>
        <div class="options" ref="dayList">
          <div class="option" @click="selectDay(option)" v-for="option in days" :key="option" :class="{ selected: selectedDay === option }">
            {{ option }}
          </div>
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
    selectedDate: {
      type: String,
      required: true
    },
    pickerTitle: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      years: Array.from({ length: 65 }, (_, i) => `${1960 + i}`), // 1970 - 2019
      months: Array.from({ length: 12 }, (_, i) => `${String(i + 1).padStart(2, '0')}`), // 01 - 12
      days: Array.from({ length: 31 }, (_, i) => `${String(i + 1).padStart(2, '0')}`), // 01 - 31
      selectedYear: '',
      selectedMonth: '',
      selectedDay: ''
    };
  },
  watch: {
    selectedDate: {
      immediate: true,
      handler(newValue) {
        if (newValue) {
          const [year, month, day] = newValue.split('-');
          this.selectedYear = year;
          this.selectedMonth = month;
          this.selectedDay = day;
        }
      }
    }
  },
  methods: {
    selectYear(year) {
      this.selectedYear = year;
      this.updateDays();
    },
    selectMonth(month) {
      this.selectedMonth = month;
      this.updateDays();
    },
    selectDay(day) {
      this.selectedDay = day;
    },
    updateDays() {
      const year = parseInt(this.selectedYear);
      const month = parseInt(this.selectedMonth);
      if (year && month) {
        const daysInMonth = new Date(year, month, 0).getDate();
        this.days = Array.from({ length: daysInMonth }, (_, i) => `${String(i + 1).padStart(2, '0')}`);
      }
    },
    confirmSelection() {
      const date = `${this.selectedYear}-${this.selectedMonth}-${this.selectedDay}`;
      this.$emit('confirm', date);
      this.closePicker();
    },
    closePicker() {
      this.$emit('close');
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

.options-container {
  display: flex;
  justify-content: space-between;
}

.options {
  flex: 1;
  overflow-y: auto;
  max-height: 350rpx;
  border: 1px solid #ccc;
  margin: 0 5px;
}

.option {
  padding: 10px;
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
