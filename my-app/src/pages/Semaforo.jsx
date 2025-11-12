import React from 'react'
import SemaforoComponent from '../componets/Semaforo/SemaforoComponent'
import SemaforoHook from '../hooks/SemaforHook'

export default function Semaforo() {
  const currentLight = SemaforoHook(); 

  return (
    <div className="wrapper mt-5">
      <div className="container">
        <h1 className='mb-5'>Semaforos</h1>
        <SemaforoComponent currentLight={currentLight} />
      </div>
    </div>
  );
}