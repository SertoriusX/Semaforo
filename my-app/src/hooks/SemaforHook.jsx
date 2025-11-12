import { useState, useEffect } from "react";
const RED = "red";
const GREEN = "green";
const YELLOW = "yellow";

const LIGHTS = [RED, GREEN, YELLOW];

const SemaforoHook = () => {
  const [currentLight, setCurrentLight] = useState(RED);

const toggleCurrentLight = () => {
 const nextLight = LIGHTS.map((light, index) => {
      if (light === currentLight) {
        return LIGHTS[(index + 1) % LIGHTS.length];
      }
      return null; 
    }).find((light) => light !== null); 

    setCurrentLight(nextLight);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      toggleCurrentLight();
    }, 3000);

    return () => clearTimeout(timer);
  }, [currentLight]);

  return currentLight;
};
export default SemaforoHook