<template>
	<view>
		<view>记录饮食摄入量</view>
		<button @click="recipe">下一页</button>
	</view>
</template>

<script>
	export default {
	  methods: {
	    recipe() {
	      uni.navigateTo({
	        url: '/pages/MealQainhome/recipe/recipe'
	      });
	    }
	  }
	}
</script>

<style>

</style>
