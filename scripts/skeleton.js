import * as THREE from 'three';

/** Monta um personagem articulado simples usando Groups como juntas. */
export function createProceduralCharacter({ color = 0x3b82f6, limbColor = 0x26354a } = {}) {
  const root = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color, roughness: 0.75 });
  const limbMat = new THREE.MeshStandardMaterial({ color: limbColor, roughness: 0.8 });
  const sphere = new THREE.SphereGeometry(0.22, 16, 12);
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.65, 4, 8), bodyMat);
  torso.position.y = 1.35;
  root.add(torso);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.25, 20, 16), bodyMat);
  head.position.y = 2.05;
  root.add(head);
  const joints = {};
  for (const side of [-1, 1]) {
    const key = side < 0 ? 'left' : 'right';
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.34, 1.7, 0);
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.48, 3, 7), limbMat);
    arm.position.y = -0.3;
    shoulder.add(arm);
    root.add(shoulder);
    joints[key + 'Arm'] = shoulder;
    const hip = new THREE.Group();
    hip.position.set(side * 0.16, 0.92, 0);
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.55, 3, 7), limbMat);
    leg.position.y = -0.36;
    hip.add(leg);
    root.add(hip);
    joints[key + 'Leg'] = hip;
  }
  joints.head = head;
  joints.torso = torso;
  root.userData.joints = joints;
  return root;
}

export function animateWalk(character, time, amplitude = 0.45) {
  const j = character.userData.joints;
  if (!j) return;
  const swing = Math.sin(time * 6) * amplitude;
  j.leftArm.rotation.x = swing;
  j.rightArm.rotation.x = -swing;
  j.leftLeg.rotation.x = -swing;
  j.rightLeg.rotation.x = swing;
}
