import { useKeyboardControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { RigidBody } from "@react-three/rapier";
import { Controls } from "../App";
import { useRef } from "react";
import { Vector3 } from "three";




const MOVEMENT_SPEED = 5;
const JUMP_FORCE = 8;

export const Player = ({setText_platform}) => {


  const [,get] = useKeyboardControls();
  const cub_ref = useRef();

  const impulse = new Vector3(); //[x,y,z]

  useFrame(()=>{
    impulse.x = 0;
    impulse.y = 0;
    impulse.z = 0;

    const curVel = cub_ref.current?.linvel();//y > 0 
    

    if (get()[Controls.forward]) {
        impulse.z -=MOVEMENT_SPEED;
    }
    if (get()[Controls.back]) {
      impulse.z +=MOVEMENT_SPEED;
    }
    if (get()[Controls.left]) {
      impulse.x -=MOVEMENT_SPEED

    }
    if (get()[Controls.right]) {
      impulse.x +=MOVEMENT_SPEED
    }
    if (get()[Controls.jump]) {
      impulse.y +=JUMP_FORCE;
    }
    else{
      impulse.y = curVel?.y;
    }

    cub_ref.current?.setLinvel(impulse,true);

  })


  return <RigidBody 
          colliders="ball"
            gravityScale={2.5}
          ref={cub_ref} 
           onCollisionEnter={
            (ob)=>{
              if(ob.rigidBodyObject.name ==="ground"){
                console.log("On Ground");
              }

              if(ob.rigidBodyObject.name ==="platform"){
                setText_platform(true);
                console.log("HIT THE PLATFORM");
              }
             
            }
           }
          >
                  <mesh position-y={0.5} castShadow>
                    <boxGeometry args={[1, 1, 1]} />
                    <meshStandardMaterial color="greenyellow" />
                  </mesh>
          </RigidBody>
};
