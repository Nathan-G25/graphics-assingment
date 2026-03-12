
import React, { useRef, useEffect } from 'react'
import { useGLTF } from '@react-three/drei'
import islandScene from '../assets/ArtifactsIsland.glb'
import { a } from '@react-spring/three'
import { useFrame, useThree } from '@react-three/fiber'

const Island2 = ({isRotating, setIsRotating, setCurrentStage, ...props}) =>  {
  const islandRef = useRef();
   const {gl, viewport} = useThree();
   const lastX = useRef(0);
   const rotationSpeed = useRef(0);
   const dampingFactor = 0.95;
 
   const handlePointerDown = (e) => {
     e.stopPropagation();
     e.preventDefault();
     setIsRotating(true);
     const clientX = e.touches ? 
     e.touches[0].clientX : e.clientX;
 
     lastX.current = clientX;
   }
 
   const handlePointerUp = (e) => {
     e.stopPropagation();
     e.preventDefault();
     setIsRotating(false);
 
   }
 
   const handlePointerMove = (e) => {
     e.stopPropagation();
     e.preventDefault();
 
     if(isRotating){
     const clientX = e.touches ? 
     e.touches[0].clientX : e.clientX;
 
     const delta = (clientX - lastX.current) / viewport.width;
     islandRef.current.rotation.y += delta * Math.PI * 0.012;
 
     lastX.current = clientX;
     rotationSpeed.current = delta * 0.012 * Math.PI;
     }
   }    
 
   const handleKeyDown = (e) => {
    e.stopPropagation();
    e.preventDefault();
    
     if (e.key == 'ArrowLeft') {
       if (!isRotating) setIsRotating(true);
       islandRef.current.rotation.y += 0.012 * Math.PI;
       rotationSpeed.current = 0.0125;
     } else if (e.key == 'ArrowRight') {
       if (!isRotating) setIsRotating(true);
       islandRef.current.rotation.y -= 0.012 * Math.PI;
       rotationSpeed.current = -0.0125;
     }
   }
 
       const handleKeyUp = (e) => {
         if(e.key === 'ArrowLeft' || e.key === 'ArrowRight'){
           setIsRotating(false);
         }
       }
 
     
   
 
   useFrame(() => {
     if(!isRotating) {
       rotationSpeed.current *= dampingFactor;
 
       if(Math.abs(rotationSpeed.current) < 0.001) {
         rotationSpeed.current = 0;
 
       }
       islandRef.current.rotation.y += rotationSpeed.current;
     } else {
       const rotation = islandRef.current.rotation.y;
 
       const normalizedRotation = ((rotation % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
 
      // Set the current stage based on the island's orientation
      switch (true) {
        case normalizedRotation >= 3.3&& normalizedRotation <= 3.5:
          setCurrentStage(5);
          break;
         case normalizedRotation >= 2.45 && normalizedRotation <= 2.85:
           setCurrentStage(4);
           break;
         case normalizedRotation >= 0.85 && normalizedRotation <= 1.3:
           setCurrentStage(3);
           break;
         case normalizedRotation >= 3.8 && normalizedRotation <= 4.0:
           setCurrentStage(2);
           break;
         case normalizedRotation >= 4.6 && normalizedRotation <= 5.3:
           setCurrentStage(1);
           break;
         default:
           setCurrentStage(null);
       }
       
 
     }
   })
 
   useEffect(() =>{ 
     const canvas = gl.domElement;
     canvas.addEventListener("pointerdown", handlePointerDown);
     canvas.addEventListener("pointerup", handlePointerUp);
     canvas.addEventListener("pointermove", handlePointerMove);
     document.addEventListener('keydown', handleKeyDown);
     document.addEventListener('keyup', handleKeyUp);
 
     return () => {
       canvas.removeEventListener('pointerdown', handlePointerDown);
       canvas.removeEventListener('pointerup', handlePointerUp);
       canvas.removeEventListener('pointermove', handlePointerMove);
       document.removeEventListener('keydown', handleKeyDown);
       document.removeEventListener('keyup', handleKeyUp);
 
     }
   }, [gl, handlePointerDown, handlePointerUp, handlePointerMove])   
 const { nodes, materials } = useGLTF(islandScene)
  return (
    <a.group {...props} ref={islandRef}>
      <group position={[35.401, 24.09, -174.738]} rotation={[-Math.PI / 2, 0, 0]} scale={4.137}>
        <group rotation={[Math.PI / 2, 0, 0]}>
          <group position={[33.363, -4.23, 0.341]} scale={[0.5, 1, 0.5]}>
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Object_26.geometry}
              material={materials.stone}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Object_27.geometry}
              material={materials.grass}
            />
          </group>
          <group position={[8.301, -3.236, -15.725]}>
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Object_29.geometry}
              material={materials.stone}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Object_30.geometry}
              material={materials.grass}
            />
          </group>
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.Object_24.geometry}
            material={materials.grass}
            position={[38.72, -1.505, 44.846]}
          />
        </group>
      </group>
      <group
        position={[192.139, 28.504, 2.312]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[29.187, 30.237, 39.567]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Object_2.geometry}
          material={materials.main}
          position={[0.049, -0.112, 0.01]}
          scale={11.853}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Object_3.geometry}
          material={materials.main}
          position={[0.025, -0.129, 0.062]}
          scale={11.853}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Cube.geometry}
        material={materials['Material.002']}
        position={[-98.173, 61.308, 47.669]}
        scale={14}
      />
      <group position={[178.917, 26.303, -164.791]} rotation={[-Math.PI / 2, 0, 0]} scale={70.75}>
        <group rotation={[Math.PI / 2, 0, 0]} scale={0.01}>
          <group
            position={[-3.511, -0.405, -14.936]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={65.736}>
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.base_2__0.geometry}
              material={materials['Scene_-_Root']}
              position={[-0.001, -0.001, 0.009]}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.base_2__0001.geometry}
              material={materials['Scene_-_Root']}
            />
          </group>
          <group position={[-3.34, -0.405, -15.104]} rotation={[-Math.PI / 2, 0, 0]} scale={65.736}>
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.cup_2__0.geometry}
              material={materials['Scene_-_Root']}
              position={[-0.001, 0.003, -0.006]}
            />
          </group>
        </group>
      </group>
      <group position={[-0.058, 0.089, -0.081]} rotation={[-0.292, 0.468, 0.819]}>
        <group rotation={[Math.PI / 2, 0, 0]}>
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.defaultMaterial.geometry}
            material={materials.lambert2}
            position={[187.687, -160.213, 27.148]}
            rotation={[-0.002, -0.288, 0.17]}
            scale={24.519}
          />
        </group>
      </group>
      <group
        position={[-166.043, 20.747, -86.401]}
        rotation={[Math.PI / 2, -0.848, -Math.PI]}
        scale={86.655}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Object_2001.geometry}
          material={materials.Headrest_2_LowPoly_u1_v1}
          position={[0.033, 1.68, -0.652]}
          scale={3.986}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Object_3001.geometry}
          material={materials.Headrest_2_LowPoly_u1_v1}
          position={[0.038, 1.68, -0.657]}
          scale={3.986}
        />
      </group>
      <group position={[35.401, 24.09, -174.738]} rotation={[-Math.PI / 2, 0, 0]} scale={4.137}>
        <group rotation={[Math.PI / 2, 0, 0]}>
          <group position={[38.72, -1.505, 44.846]}>
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Object_23001.geometry}
              material={materials['stone.002']}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Object_24001.geometry}
              material={materials['grass.003']}
            />
          </group>
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.Object_26002.geometry}
            material={materials['stone.002']}
            position={[33.363, -4.23, 0.341]}
            scale={[0.5, 1, 0.5]}
          />
        </group>
      </group>
      <group position={[35.401, 24.09, -174.738]} rotation={[-Math.PI / 2, 0, 0]} scale={4.137}>
        <group rotation={[Math.PI / 2, 0, 0]}>
          <group position={[38.72, -1.505, 44.846]}>
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Object_23002.geometry}
              material={materials['stone.003']}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Object_24003.geometry}
              material={materials['grass.005']}
            />
          </group>
        </group>
      </group>
      <group position={[35.401, 24.09, -174.738]} rotation={[-Math.PI / 2, 0, 0]} scale={4.137}>
        <group rotation={[Math.PI / 2, 0, 0]}>
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.Object_24004.geometry}
            material={materials['grass.006']}
            position={[38.72, -1.505, 44.846]}
          />
        </group>
      </group>
      <group position={[-286.705, 16.504, -177.525]} rotation={[-Math.PI / 2, 0, 0]} scale={4.137}>
        <group rotation={[Math.PI / 2, 0, 0]}>
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.Object_24005.geometry}
            material={materials['grass.007']}
            position={[47.673, -1.154, 52.502]}
          />
        </group>
      </group>
      <group position={[-286.705, 16.504, -177.525]} rotation={[-Math.PI / 2, 0, 0]} scale={4.137}>
        <group rotation={[Math.PI / 2, 0, 0]}>
          <group position={[47.673, -1.154, 52.502]}>
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Object_23003.geometry}
              material={materials['stone.004']}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Object_24006.geometry}
              material={materials['grass.008']}
            />
          </group>
        </group>
      </group>
      <group position={[-286.705, 16.504, -177.525]} rotation={[-Math.PI / 2, 0, 0]} scale={4.137}>
        <group rotation={[Math.PI / 2, 0, 0]}>
          <group position={[47.673, -1.154, 52.502]}>
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Object_23004.geometry}
              material={materials['stone.005']}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Object_24007.geometry}
              material={materials['grass.009']}
            />
          </group>
        </group>
      </group>
      <group position={[-286.705, 16.504, -177.525]} rotation={[-Math.PI / 2, 0, 0]} scale={4.137}>
        <group rotation={[Math.PI / 2, 0, 0]}>
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.Object_24008.geometry}
            material={materials['grass.010']}
            position={[47.673, -1.154, 52.502]}
          />
        </group>
      </group>
      <group position={[-254.579, 25.761, -454.935]} rotation={[-Math.PI / 2, 0, 0]} scale={4.137}>
        <group rotation={[Math.PI / 2, 0, 0]}>
          <group position={[29.878, -9.127, 58.477]} scale={0.897}>
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Object_24002.geometry}
              material={materials['grass.011']}
              position={[-0.201, 3.508, -0.95]}
              scale={0.828}
            />
          </group>
        </group>
      </group>
      <group position={[-254.579, 25.761, -454.935]} rotation={[-Math.PI / 2, 0, 0]} scale={4.137}>
        <group rotation={[Math.PI / 2, 0, 0]}>
          <group position={[29.878, -9.127, 58.477]} scale={0.897}>
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Object_23005.geometry}
              material={materials['stone.006']}
              position={[-0.201, 3.508, -0.95]}
              scale={0.828}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Object_24009.geometry}
              material={materials['grass.012']}
              position={[-0.201, 3.508, -0.95]}
              scale={0.828}
            />
          </group>
        </group>
      </group>
      <group position={[-254.579, 25.761, -454.935]} rotation={[-Math.PI / 2, 0, 0]} scale={4.137}>
        <group rotation={[Math.PI / 2, 0, 0]}>
          <group position={[29.878, -9.127, 58.477]} scale={0.897}>
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Object_24010.geometry}
              material={materials['grass.013']}
              position={[-0.201, 3.508, -0.95]}
              scale={0.828}
            />
          </group>
        </group>
      </group>
      <group position={[-254.579, 25.761, -454.935]} rotation={[-Math.PI / 2, 0, 0]} scale={4.137}>
        <group rotation={[Math.PI / 2, 0, 0]}>
          <group position={[29.878, -9.127, 58.477]} scale={0.897}>
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Object_24011.geometry}
              material={materials['grass.014']}
              position={[-0.201, 3.508, -0.95]}
              scale={0.828}
            />
          </group>
        </group>
      </group>
    </a.group>
  )
}

export default Island2
