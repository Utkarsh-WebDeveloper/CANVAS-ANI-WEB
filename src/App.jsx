import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const App = () => {

  // current index and MaxIndex
 const frame = useRef({
  currentIndex: 1,
  maxIndex: 422,
});

  const imageObjects = useRef([]); // inhe images ko load karna heh view keh andar
  const imagesLoaded = useRef(0);
  const canvasRef = useRef(null);
  const parentDivRef = useRef(null);

  // preLoad images
  useEffect(() => {
    preLoadImages();
  }, []);

  const preLoadImages = () => {
    for (let i = 1; i <= frame.current.maxIndex; i++) {
      const imageUrl = `./imgs/frame_${i.toString().padStart(4, '0')}.jpeg`;
      const img = new Image();
      img.src = imageUrl;
      console.log(img);

      img.onload = () => {
        imagesLoaded.current++;

        if (imagesLoaded.current === frame.current.maxIndex) {
          console.log('All images Loaded');
          loadImage(frame.current.currentIndex); // here we load the first image after all images are loaded
        }
      };

      imageObjects.current.push(img); // here we push the image into the array after loading one by one
    }
  };

  // Load Images
  const loadImage = (index) => {
    if (index >= 1 && index <= frame.current.maxIndex) {
      const img = imageObjects.current[index - 1];
      const canvas = canvasRef.current;

      if (canvas && img) {
        const ctx = canvas.getContext('2d');
        // canvas seh hum jo jo kr skte heh ab hum wo ctx seh bhee kr skte heh.

        if (ctx) {
          canvas.width = window.innerWidth;
          canvas.height = window.innerHeight;

          // image ko screen keh andar fit krna heh
          const scaleX = canvas.width / img.width;
          const scaleY = canvas.height / img.height;
          const scale = Math.max(scaleX, scaleY);
          // yeh ensure krta heh keh image pura canvas ko cover krdeh

          const newWidth = img.width * scale;
          const newHeight = img.height * scale;

          // hum image ko center me la rhe heh
          const offsetX = (canvas.width - newWidth) / 2;
          const offsetY = (canvas.height - newHeight) / 2;

          ctx.clearRect(0, 0, canvas.width, canvas.height);
          // here we clear the canvas before drawing new image

          ctx.imageSmoothingEnabled = true;
          // yeh image ko smooth krta heh jab wo resize hoti heh
          ctx.imageSmoothingQuality = 'high';
          // yeh high quality smoothing krta heh

          ctx.drawImage(img, offsetX, offsetY, newWidth, newHeight);
          // yeh image ko draw krta heh canvas pe

         
        }
      }
    }
  };

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: parentDivRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        pin: canvasRef.current,
      },
    });

    tl.to(frame.current, {
      currentIndex: frame.current.maxIndex,
      onUpdate: () => {
        loadImage(Math.floor(frame.current.currentIndex));
      }
    });
  }, []);

  return (
    <div  className="w-full bg-zinc-900">
      <div ref={parentDivRef} className="w-full h-[800vh]">
        <div className="w-full h-screen ">
          <canvas ref={canvasRef} className="w-full h-screen"></canvas>
        </div>
      </div>
    </div>
  );
};

export default App;

