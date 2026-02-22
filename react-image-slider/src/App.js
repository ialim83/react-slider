// import logo from './logo.svg';
import React from 'react'
import './App.css';
import ImageSlider from './components/ImageSlider';
import { SliderData } from './components/SliderData';

function App() {
  return (
    <div className="App">
      <ImageSlider slides={SliderData}></ImageSlider>
      <div className="">
        {/* <img src={logo} className="App-logo" alt="logo" /> */}
      </div>
    </div>
  );
}

export default App;
