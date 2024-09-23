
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
import Bookshelf from '@/components/Bookshelf.vue';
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

    declare type switchesType = {
      monitor: boolean,
      monitorTable: boolean,
      notebook: boolean,
      phone: boolean,
      phoneTable: boolean,
      keyboard: boolean,
      cup: boolean,
      fan: boolean,
      mouse: boolean,
      spliter: boolean,
      desk: boolean
    }
    const switches=ref({
      monitor: true,
      monitorTable: true,
      notebook: true,
      phone: true,
      phoneTable: true,
      keyboard: true,
      cup: true,
      fan: true,
      mouse: true,
      spliter: true,
      desk: true
    } as switchesType);
    function handleSwitches(key: keyof switchesType) {
      switches.value[key] = !switches.value[key];
      debugger
    }
</script>
<template>
  <div class="pc" oncontextmenu="return false">
   
    <template  v-if="!fullScreen">
        <div class="selector">
          <div :class="`selector-item ${switches.monitor ? 'active' : ''}`" @click="handleSwitches('monitor')"><span></span>显示器</div>
          <div :class="`selector-item ${switches.monitorTable ? 'active' : ''}`" @click="handleSwitches('monitorTable')"><span></span>显示器支架</div>
          <div :class="`selector-item ${switches.phone ? 'active' : ''}`" @click="handleSwitches('phone')"><span></span>手机</div>
          <div :class="`selector-item ${switches.phoneTable ? 'active' : ''}`" @click="handleSwitches('phoneTable')"><span></span>手机支架</div>
          <div :class="`selector-item ${switches.notebook ? 'active' : ''}`" @click="handleSwitches('notebook')"><span></span>笔记本</div>
          <div :class="`selector-item ${switches.keyboard ? 'active' : ''}`" @click="handleSwitches('keyboard')"><span></span>键盘</div>
          <div :class="`selector-item ${switches.cup ? 'active' : ''}`" @click="handleSwitches('cup')"><span></span>杯子</div>
          <div :class="`selector-item ${switches.fan ? 'active' : ''}`" @click="handleSwitches('fan')"><span></span>风扇</div>
          <div :class="`selector-item ${switches.spliter ? 'active' : ''}`" @click="handleSwitches('spliter')"><span></span>隔断</div>
          <div :class="`selector-item ${switches.desk ? 'active' : ''}`" @click="handleSwitches('desk')"><span></span>桌子</div>
        </div>
        <div style="position: absolute;margin-top: -18.5em">
          <Spliter v-if="switches.spliter"/>
        </div>
        <div style="position: absolute;">
          <Desk  v-if="switches.desk"></Desk>
        </div>
        
        <div style="position: absolute;scale: 0.4;margin-left: -56em;margin-top:-5em;">;">
          <Bookshelf></Bookshelf>
        </div>
        <div v-if="switches.notebook" style="position: absolute;left: 4em;scale: 0.5;transform: rotateZ(-10deg);">
          <notebook v-if="system" :system-content="system"></notebook>                      
        </div>
        <div style="position: absolute;left: 12em;margin-top: 5em; ">
          <div  v-if="switches.phoneTable" style="position: absolute; scale: 0.56;">
            <PhoneTable/>
          </div>
          <div  v-if="switches.phone" style="position: absolute;margin-top: -4.65em;margin-left: 1em; scale: 0.4;
          transform:rotate3d(1, 0, 0, 40deg) rotate3d(0, 1, 0, 5deg)  rotate3d(0, 0, 1, -18deg)
          ">
            <phone :isPower="false" bgColor="#333"/>
          </div>
        </div>
        <div style="position: relative;margin-left: 14em; display: flex;align-items: flex-end; ">
            <div style="display:flex;flex-direction: column;align-items:center;justify-content: center;">
              <div v-if="switches.monitorTable" style="position:absolute;top:25em;scale: 0.8;">
                <monitorTable/>
              </div>
              <div v-if="switches.monitor"  style="margin-bottom:6em">
                <Monitor v-if="system" :system-content="system"></Monitor>
              </div>
            </div>
            <cup  v-if="switches.cup" />
            <electricFan  v-if="switches.fan" ></electricFan>
        </div>        
        <div v-if="switches.keyboard"  style="
          transform: rotateX(60deg);scale: 0.5;
          display: flex;
          margin-left: 15em;
          margin-top: -8em;
        ">
          <Keyboard   @change="keyChange" :full="true"></Keyboard>
          
          <div  style="width: 30em;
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
.pc .selector {
  position: absolute;
  bottom: 1em;
  left: 0;
  width: 100%;
  height: 1em;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  z-index: 999;
  font-size: 1rem;
  
}
.pc .selector-item {
  display: flex;
  flex-direction: row;
  line-height: 1em;
  margin: 0 0.2em;
  font-size: 1rem;
  cursor: pointer;
  user-select: none;
  transition: all 0.3s;
}
.pc .selector-item:hover {
  transform: scale(1.1);
  font-size: 1.1rem;
}
.pc .selector-item span {
  width: 1em;
  height: 1em;
  background-color: #333;
}
.pc .active span {
  background-color: #02f40a;
}
</style>
