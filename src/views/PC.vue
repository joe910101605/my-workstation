
<script setup lang="ts">
import Monitor from '../components/Monitor.vue';
import Keyboard from '../components/Keyboard.vue';
import Desk from '@/components/Desk.vue';
import Mouse from '@/components/Mouse.vue';
import System from '@/components/System.vue';
import { h, onMounted, ref } from 'vue';
import SystemDeskopItem from '@/components/SystemDeskopItem.vue';
import IconChrome from '@/components/icons/IconChrome.vue';
import IconNotepad from '@/components/icons/IconNotepad.vue';
import browserContent from '@/components/app/BrowserContent.vue';
import notebook from '@/components/Notebook.vue';
import cup from '@/components/Cup.vue';
import electricFan from '@/components/ElectricFan.vue';
import popMenu from '@/components/PopMenu.vue';
import phone from '@/components/Phone.vue';
import type { sys } from 'typescript';
import PhoneTable from '@/components/PhoneTable.vue';
import MonitorTable from '@/components/MonitorTable.vue';
import Spliter from '@/components/Spliter.vue';
const system = ref({} as object);
const fullScreen = ref(false);
function keyChange(keys: number[]) {
  // console.log(keys);
}

onMounted(() => {
  system.value = h(System, {fontSize: '0.5rem'});
  
  window.addEventListener('keydown', (e) => {
    console.log(e.key);
    if (e.key === 'Escape') {
      fullScreen.value = !fullScreen.value;
    }      
  })
});
const fontSizeGlobal = ref(0);

    function handleResize() {
			
			// 设置根元素的字体大小
      const fontSize=window.innerWidth / 100;
			fontSizeGlobal.value=fontSize;
			document.documentElement.style.setProperty('font-size', fontSize+'px');

		}
    
		window.onresize = handleResize;
		handleResize();
    
</script>
<template>
  <div class="pc" oncontextmenu="return false">
    <template  v-if="!fullScreen">
        <div style="position: absolute;margin-top: -18.5em">
          <Spliter/>
        </div>
        <div style="position: absolute;">
          <Desk></Desk>
        </div>
        <div style="position: absolute;left: 4em;scale: 0.5;transform: rotateZ(-10deg);">
          <notebook v-if="system" :system-content="system"></notebook>                      
        </div>
        <div style="position: absolute;left: 12em;margin-top: 5em; ">
          <div style="position: absolute; scale: 0.56;">
            <PhoneTable/>
          </div>
          <div style="position: absolute;margin-top: -4.65em;margin-left: 1em; scale: 0.4;
          transform:rotate3d(1, 0, 0, 40deg) rotate3d(0, 1, 0, 5deg)  rotate3d(0, 0, 1, -18deg)
          ">
            <phone :isPower="false" bgColor="#333"/>
          </div>
        </div>
        <div style="position: relative;margin-left: 14em; display: flex;align-items: flex-end; ">
            <div style="display:flex;flex-direction: column;align-items:center;justify-content: center;">
              <div style="position:absolute;top:25em;scale: 0.8;"><monitorTable/></div>
              <div style="margin-bottom:6em">
                <Monitor v-if="system" :system-content="system"></Monitor>
              </div>
            </div>
            <cup/>
            <electricFan></electricFan>
        </div>        
        <div style="
          transform: rotateX(60deg);scale: 0.5;
          display: flex;
          margin-left: 15em;
          margin-top: -8em;
        ">
          <Keyboard @change="keyChange" :full="true"></Keyboard>
          
          <div style="width: 30em;
                      height: 20em;
                      background-color: #3d3c3c;
                      border-radius: 1.5em;margin-left: 4em;
        ">
            <Mouse></Mouse>
          </div>
        </div>     
        
    </template>
    <template v-else>
      <System fontSize="1.5rem"></System>
    </template>
    
    <!-- <Keyboard @change="keyChange" :full="false"></Keyboard> -->
    <!-- <notebook :system-content="system"></notebook> -->
    
    
  </div>
</template>

<style>
/* @media (min-width: 1024px) { */
  .pc {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    /* background: black; */
		perspective:110em;
    position: relative;
    font-size: 1rem;
  }
/* } */
</style>
