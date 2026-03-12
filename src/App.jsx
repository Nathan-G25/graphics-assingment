import {  Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
// import { Loader } from 'three'
import "./index.css"
import Loader from "../src/components/Loader";
import Island2 from "./models/Island2";
import { OrbitControls } from "@react-three/drei";
import ArtifactInfo from "./components/ArtifactInfo";
import { Stars } from "@react-three/drei";
import Bird from "./models/Bird";
import { Modal } from "antd";
import artifactData from "./components/AritfactData";
const App = () => {
  const [isRotating, setIsRotating] = useState(false);
  const [currentStage, setCurrentStage] = useState(null);
  const [openModal, setopenModal] = useState(false);
  const [content, setcontent] = useState("");
  useEffect(() => {
    console.log("Current Stage: ", currentStage);
    artifactData.forEach((d) => {
      if (d.id == currentStage) {
        setcontent(d.contents);
      }
    });
  }, [currentStage]);

  return (
    <div className=" w-screen h-screen relative ">
      <div
        className=" absolute top-28 left-0 right-0 z-10 flex items-center justify-center text-2xl font-bold text-white"
        onClick={() => {
          setopenModal(true);
        }}
      >
        {currentStage && <ArtifactInfo currentStage={currentStage} />}
      </div>
      <Modal
        open={openModal}
        onCancel={() => setopenModal(false)}
        onOk={() => setopenModal(false)}
      >
        <p>{content}</p>
        <div></div>
      </Modal>
      <Canvas
        className={`w-full h-full bg-gray-900 ${
          isRotating ? "cursor-grabbing" : "cursor-grab"
        }`}
        camera={{ near: 0.1, far: 1000 }}
      >
        <Suspense fallback={<Loader />}>
          <OrbitControls enableZoom enableDamping />
          {/* <spotLight position={[1, 1, 1]} angle={80} penumbra={4} /> */}
          <directionalLight intensity={3} position={[1, 1, 1]} />
          <ambientLight intensity={0.5} />
          <hemisphereLight
            skycolor="#b1e1ff"
            groundColor="#000000"
            intensity={2}
          />
          <pointLight position={[10, 5, 10]} intensity={2} />
          <spotLight
            position={[0, 50, 10]}
            angle={0.15}
            penumbra={1}
            intensity={2}
          />
          <Stars />
          <Island2
            scale={0.02}
            position={[0, -1, -2]}
            // rotation={islandRotation}
            isRotating={isRotating}
            setIsRotating={setIsRotating}
            setCurrentStage={setCurrentStage}
          />
          <Bird />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default App;
