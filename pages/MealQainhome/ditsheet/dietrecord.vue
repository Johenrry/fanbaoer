<template>
	<view>
		<view>饮食记录</view>
		<button @click="waterintake">下一页</button>
	</view>
</template>

<script>
	export default {
	  methods: {
	    waterintake() {
	      uni.navigateTo({
	        url: '/pages/MealQainhome/ditsheet/waterintake'
	      });
	    }
	  }
	}
</script>


<style>

</style>
