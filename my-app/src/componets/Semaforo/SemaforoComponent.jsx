import React from 'react'
import SemaforoLight from './SemaforoLight';
export default function SemaforoComponent({ currentLight }) {
  return (
    <div id="container" className='d-flex flex-column align-items-center justify-content-center'>
      <SemaforoLight currentLight={currentLight} identifier="red" lightState="red" />
      <SemaforoLight currentLight={currentLight} identifier="yellow" lightState="yellow" />
      <SemaforoLight currentLight={currentLight} identifier="green" lightState="green" />
    </div>
  );
}