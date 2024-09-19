<script setup lang="ts">
defineProps<{
}>()

</script>

<template>
  		<div class="fan">
			<!-- <div class="cup-cover"></div> -->
			<div class="head">
				
				<div class="leafs">
					<div class="leaf"></div>
					<div class="leaf"></div>
					<div class="leaf"></div>
					<div class="leaf"></div>
					<div class="leaf"></div>
				</div>
				
				<div class="front">
				</div>
			</div>
			<div class="support">

			</div>
			<div class="base">

			</div>
		</div>
</template>

<style scoped>
	.fan {
		position: relative;
		width: 20em;
		height: 20em;
		background-color: #ccc;
		display: flex;
		justify-content: center;
		align-items: center;
		
	}

	.fan .head {
		width: 8em;
		height: 8em;
		background-color: #33333333;
		transform: translate(-50%, -50%);
		border-radius: 50%;

		
		
	}
	
	.fan .head .front {
		width:8em;
		height: 8em;
		background-color: #fff;
		/* opacity: 0.5; */
		border-radius: 50%
	}

	.fan .head .leafs {
		width: 100%;
		height: 100%;
		position: absolute;
	}


	.fan .head .leafs {
		
	}

	.fan .head .leafs .leaf {
		
	}

	.fan .support {
	
	}

	.fan .base {
		
	}
</style>