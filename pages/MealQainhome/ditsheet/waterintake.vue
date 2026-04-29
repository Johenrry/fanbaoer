<template>
	<view>
		<view>记录饮水量</view>
		<button @click="dietaryintake">下一页</button>
	</view>
</template>

<script>
	export default {
	  methods: {
	    dietaryintake() {
	      uni.navigateTo({
	        url: '/pages/MealQainhome/ditsheet/dietaryintake'
	      });
	    }
	  }
	}
</script>

<style>

</style>
