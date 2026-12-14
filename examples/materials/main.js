import * as THREE from 'three';
import { createScene } from '../../scripts/scene.js';
import { createPerspectiveCamera } from '../../scripts/camera.js';
import { createRenderer, attachRenderer, observeResize } from '../../scripts/renderer.js';
import { addAmbientLighting, addDirectionalLight } from '../../scripts/lighting.js';
import { startAnimationLoop } from '../../scripts/animation.js';

const app=document.querySelector('#app'),scene=createScene({background:0x171d2b});
const camera=createPerspectiveCamera({aspect:app.clientWidth/app.clientHeight,position:[5,3.4,7]});
const renderer=createRenderer();attachRenderer(renderer,app);observeResize(renderer,camera,app);
addAmbientLighting(scene,{intensity:.9});addDirectionalLight(scene,{intensity:2.5,position:[-3,6,5]});
const samples=[
  {name:'Fosco',roughness:1,metalness:0,color:0x4f8cff},
  {name:'Polido',roughness:.08,metalness:.1,color:0x35c9a5},
  {name:'Metal',roughness:.25,metalness:1,color:0xb8c4d8},
  {name:'Padrão',roughness:.5,metalness:.25,color:0xffa64d}
];
samples.forEach((s,i)=>{
 const mat=new THREE.MeshStandardMaterial({color:s.color,roughness:s.roughness,metalness:s.metalness});
 const ball=new THREE.Mesh(new THREE.SphereGeometry(.65,48,32),mat);
 ball.position.set((i-1.5)*1.8,.1,0);ball.castShadow=true;scene.add(ball);
});
scene.add(new THREE.GridHelper(10,10,0x61738c,0x34445c));
startAnimationLoop(renderer,(dt)=>scene.children.forEach(o=>{if(o.isMesh)o.rotation.y+=dt*.18;}),()=>renderer.render(scene,camera));
