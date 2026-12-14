import * as THREE from 'three';
import { createScene } from '../../scripts/scene.js';
import { createPerspectiveCamera } from '../../scripts/camera.js';
import { createRenderer, attachRenderer, observeResize } from '../../scripts/renderer.js';
import { addAmbientLighting, addDirectionalLight } from '../../scripts/lighting.js';
import { startAnimationLoop } from '../../scripts/animation.js';

const app=document.querySelector('#app'),scene=createScene({background:0x8eb8d8,fog:{color:0x8eb8d8,near:12,far:40}});
const camera=createPerspectiveCamera({aspect:app.clientWidth/app.clientHeight,position:[7,5,10]});
const renderer=createRenderer({shadows:true});attachRenderer(renderer,app);observeResize(renderer,camera,app);
addAmbientLighting(scene,{intensity:1});addDirectionalLight(scene,{intensity:2.5,position:[-5,9,4],shadows:true});
const ground=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshStandardMaterial({color:0x4f7956,roughness:1}));
ground.rotation.x=-Math.PI/2;ground.position.y=-.08;ground.receiveShadow=true;scene.add(ground);
for(let i=0;i<18;i++){
 const height=1+Math.random()*2.5;
 const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.12,.18,height*.45,8),new THREE.MeshStandardMaterial({color:0x76543b}));
 trunk.position.set((Math.random()-.5)*24,height*.22,(Math.random()-.5)*24);trunk.castShadow=true;scene.add(trunk);
 const crown=new THREE.Mesh(new THREE.ConeGeometry(.85+Math.random()*.4,height,8),new THREE.MeshStandardMaterial({color:0x2e684b}));
 crown.position.set(trunk.position.x,height*.75,trunk.position.z);crown.castShadow=true;scene.add(crown);
}
scene.add(new THREE.HemisphereLight(0xd8efff,0x526044,.4));
startAnimationLoop(renderer,()=>{},()=>renderer.render(scene,camera));
