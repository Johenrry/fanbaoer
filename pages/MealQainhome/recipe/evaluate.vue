<template>
	<div class="chat-container">
		<div class="titleBox">
			<image @click="goRecipe()" class="titleBack" src="../../../static/toLeft.png" mode=""></image>
			<div class="chat-header">小饭团🍙</div>
		</div>
		<div class="chat-body">
			<div class="message" v-for="(message, index) in messages" :key="index"
				:class="{'user-message': message.isUser, 'right-message': message.isUser, 'left-message': !message.isUser}">
				<div v-if="!message.isUser" class="message-container">
					<image class="avatar" src="../../../static/aiavatar.png" mode=""></image>
					<div class="message-content">{{ message.text }}</div>
				</div>
				<div v-else class="message-container">
					<div class="usermessage-content">{{ message.text }}</div>
					<image class="useravatar" src="../../../static/useravatar.png" mode=""></image>
				</div>
			</div>
		</div>

		<div class="chat-footer">
			<input type="text" v-model="newMessage" @keyup.enter="sendMessage" placeholder="请输入..." />
			<button @click="sendMessage">发送</button>
		</div>
	</div>
</template>

<script>
	export default {
		data() {
			return {
				messages: [{
					text: "宝宝好呀！我是小饭团🍙，你的饮食搭子👯‍♀,有什么问题❓尽管问我,我帮宝宝排忧解惑💪",
					isUser: false,
				}, ],
				newMessage: "",
				currentMessage: "", // 用于存储正在构建的消息内容
			};
		},
		methods: {
			async sendMessage() {
				const app = getApp().globalData;
				console.log("点击了发送");
				console.log("this.messages发送的消息是：", this.messages);
				console.log("this.newMessage发送的消息是（用户当前发送的消息）：", this.newMessage);

				if (this.newMessage.trim() !== "") {
					const message = encodeURIComponent(this.newMessage); // 对消息进行编码，确保特殊字符正确传递

					const url = app.baseUrl + `/AIassistant/completions?messages=${message}`;

					// 将用户发送的消息显示在聊天框的右侧
					this.messages.push({
						text: this.newMessage,
						isUser: true,
					});
					this.newMessage = ""; // 清空输入框
					this.currentMessage = ""; // 清空正在构建的消息内容

					// 添加一个空的消息框用于显示逐字消息
					const aiMessageIndex = this.messages.push({
						text: "",
						isUser: false,
					}) - 1;

					try {
						const response = await fetch(url);
						const reader = response.body.getReader();
						const decoder = new TextDecoder("utf-8");
						let messageBuffer = "";

						while (true) {
							const {
								value,
								done
							} = await reader.read();
							if (done) break;
							messageBuffer += decoder.decode(value, {
								stream: true
							});

							// 处理服务器推送的事件流
							const events = messageBuffer.split("\n\n");
							for (let i = 0; i < events.length - 1; i++) {
								const event = events[i];
								if (event.startsWith("data:")) {
									const jsonData = event.substring(5);
									if (jsonData.trim() !== "") {
										const res = JSON.parse(jsonData);
										const content = res.choices[0].delta.content;
										if (content) {
											this.currentMessage += content;
											this.$set(this.messages, aiMessageIndex, {
												text: this.currentMessage,
												isUser: false,
											});
										}
									}
								}
							}
							messageBuffer = events[events.length - 1];
						}
					} catch (error) {
						console.error("发送消息失败:", error);
					}
				}
			},
		
			//跳转到 食谱首页
			goRecipe(){
				uni.reLaunch({
					url:'/pages/MealQainhome/recipe/recipe'
				})
			}
		},
	};
</script>

<style scoped>
	.chat-container {
		width: 100%;
		display: flex;
		flex-direction: column;
		height: 100vh;
		margin: 0 auto;
		border: 1px solid #ccc;
		overflow: hidden;
		background-color: #fff;
	}

	.titleBox {
		display: flex;
		justify-content: left;
		background-color: #f5f5f5;
	}

	.titleBack {
		width: 60rpx;
		height: 60rpx;
		margin-top: 10rpx;
	}

	.chat-header {
		width: 80%;
		/* border: 1rpx solid red; */
		padding: 10px;
		text-align: center;
		font-weight: bold;
	}

	.chat-body {
		flex: 1;
		padding: 10px;
		overflow-y: auto;
	}

	.message {
		display: flex;
		align-items: flex-start;
		margin-bottom: 10px;
		/* border: 1px solid green; */
	}

	.message-container {
		display: flex;
	}

	.user-message {
		justify-content: flex-end;
	}

	.avatar {
		width: 40px;
		height: 40px;
		border-radius: 50%;
		margin-right: 10px;
	}

	.useravatar {
		width: 40px;
		height: 40px;
		border-radius: 50%;
		margin-left: 10px;
		/* border: 1px solid red; */
	}

	.message-content {
		background-color: #f1f1f1;
		border-radius: 10px;
		padding: 10px;
		max-width: 70%;
		/* border: 1px solid red; */
	}

	.usermessage-content {
		background-color: #d1e7dd;
		border-radius: 10px;
		padding: 10px;
		max-width: 70%;
		margin-left: 50px;
		/* border: 1px solid red; */
	}


	.user-message .message-content {
		background-color: #d1e7dd;
	}

	.image-message {
		display: flex;
		justify-content: center;
		/* margin-top: 80px; */
		/* margin-right: 30px; */
		margin: 20px 0;
	}

	.image-content {
		width: 100px;
		height: 100px;
		border: 1px solid #ccc;
		border-radius: 10px;
	}

	.chat-footer {
		display: flex;
		padding: 10px;
		background-color: #f5f5f5;
	}

	.chat-footer input {
		flex: 1;
		padding: 10px;
		border: 1px solid #ccc;
		border-radius: 10px;
		margin-right: 10px;
	}

	.chat-footer button {
		height: 80rpx;
		line-height: 80rpx;
		background-color: #4caf50;
		color: #fff;
		border: none;
		border-radius: 10px;
		cursor: pointer;
	}

	.chat-footer button:hover {
		background-color: #45a049;
	}
</style>