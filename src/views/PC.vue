
<script setup lang="ts">
import Monitor from '../components/Monitor.vue';
import Keyboard from '../components/Keyboard.vue';
import Desk from '@/components/Desk.vue';
import Mouse from '@/components/Mouse.vue';
import System from '@/components/System.vue';
import { h, onMounted, ref } from 'vue';
import SystemDeskopItem from '@/components/SystemDeskopItem.vue';
import IconChrome from '@/components/icons/IconChrome.vue';
import window from '@/components/app/Window.vue';
import IconNotepad from '@/components/icons/IconNotepad.vue';
import browserContent from '@/components/app/BrowserContent.vue';
const system = ref(null);
function keyChange(keys: number[]) {
  // console.log(keys);
}

onMounted(() => {
  system.value = h(System, {fontSize: '0.5rem'});
});
</script>
<template>
  <div class="pc" oncontextmenu="return false">
    
    <!-- <div style="position: absolute;top:7rem">
      <Desk></Desk>
    </div>
    <div>
        <Monitor :system-content="system"></Monitor>
    </div>
    <div style="
      transform: rotateX(60deg);scale: 0.5;
      display: flex;
      margin-left: 15rem;
    ">
      <Keyboard @change="keyChange"></Keyboard>
      <div style="width: 30rem;
                  height: 20rem;
                  background-color: #3d3c3c;
                  border-radius: 1.5em;margin-left: 4rem;
    ">
        <Mouse></Mouse>
      </div>
    </div> -->
    <System fontSize="1.5rem"></System>
    <!-- <browserContent/> -->
    
  </div>
</template>

<style>
@media (min-width: 1024px) {
  .pc {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    /* background: black; */
		perspective:1600px;
    position: relative;
  }
}
</style>
