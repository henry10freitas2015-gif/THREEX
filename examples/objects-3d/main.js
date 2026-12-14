import * as THREE from 'three';
import { createScene } from '../../scripts/scene.js';
import { createPerspectiveCamera } from '../../scripts/camera.js';
import { createRenderer, attachRenderer, observeResize } from '../../scripts/renderer.js';
import { addAmbientLighting, addDirectionalLight } from '../../scripts/lighting.js';
import { startAnimationLoop } from '../../scripts/animation.js';

const app=document.querySelector('#app'), scene=createScene({background:0x151b2a});
const camera=createPerspectiveCamera({aspect:app.clientWidth/app.clientHeight,position:[6,5,8]});
const renderer=createRenderer(); attachRenderer(renderer,app); observeResize(renderer,camera,app);
addAmbientLighting(scene,{intensity:.75}); addDirectionalLight(scene,{intensity:2.4,position:[4,7,5]});
const items=[
  [new THREE.BoxGeometry(1,1,1),0x4f8cff],
  [new THREE.SphereGeometry(.58,32,20),0x35c9a5],
  [new THREE.ConeGeometry(.58,1.2,32),0xffb454],
  [new THREE.CylinderGeometry(.48,.48,1.1,32),0xb48cff],
  [new THREE.TorusGeometry(.42,.16,16,48),0xff6f91],
  [new THREE.OctahedronGeometry(.65),0xf2d45c]
];
items.forEach(([geometry,color],i)=>{
  const material=new THREE.MeshStandardMaterial({color,roughness:.45,metalness:.08});
  const mesh=new THREE.Mesh(geometry,material);
  mesh.position.set((i%3-1)*2.1,Math.floor(i/3)*1.8-.7,0);
  mesh.castShadow=true; scene.add(mesh);
});
scene.add(new THREE.GridHelper(10,10,0x61738c,0x34445c));
startAnimationLoop(renderer,(dt)=>scene.children.forEach((o)=>{if(o.isMesh)o.rotation.y+=dt*.35;}),()=>renderer.render(scene,camera));
