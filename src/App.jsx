import { useState } from 'react';
import { useGSAP } from "@gsap/react";
import gsap from 'gsap';
import "remixicon/fonts/remixicon.css";


function App() {
  let [showContent , setShowContent] = useState(false)
  useGSAP(()=>{
    const tl = gsap.timeline();
    
    tl.to(".vi-mask-group ",{
      rotate: 10,
      ease:"Power4.easeInOut",
      transformOrigin: "50% 50%",
      duration:2
    })
    .to(".vi-mask-group",{
      scale:10,
      duration:2,
      ease:"Expo.easeInOut",
      delay:-1.8,
      transformOrigin:"50% 50%",
      opacity:0,
      onUpdate: function(){
        if(this.progress() >= .9){
          if(document.querySelector('.svg'))document.querySelector(".svg").remove();
          setShowContent(true);
          this.kill
        }
      }
    })
  });

  useGSAP(()=>{
    const main = document.querySelector(".main");
    const grand = document.querySelector(".imagesdiv")
    main?.addEventListener("mousemove",(e)=>{ 
      const xMove = (e.clientX / window.innerWidth - 0.5) * 40;
      gsap.to(".imagesdiv .text",{
        x:`${xMove * 0.4}%`
      });
      gsap.to(".sky",{
        x:xMove
      });
      gsap.to(".background",{
        x:xMove *1.7
      });
    });

    grand?.addEventListener("click", ()=>{
      gsap.to('.imagesdiv .grand',{
        x:-100,
        ease:"power1.inOut",
        duration:2,
        transformOrigin: "center center"
      })
      gsap.to('.imagesdiv .grand',{
        scale:15,
        ease: "power1.inOut",
        transformOrigin:"center center",
        delay:2,
        opacity:0
      })
      gsap.to('.imagesdiv .theft',{
        x:-100,
        ease:"power1.inOut",
        duration:2,
        transformOrigin: "center center"
      })
      gsap.to('.imagesdiv .theft',{
        scale:15,
        ease: "power1.inOut",
        transformOrigin:"center center",
        delay:2,
        opacity:0
      })
      gsap.to('.imagesdiv .auto',{
        x:-100,
        ease:"power1.inOut",
        duration:2,
        transformOrigin: "center center"
      })
      gsap.to('.imagesdiv .auto',{
        scale:15,
        ease: "power1.inOut",
        transformOrigin:"center center",
        delay:2,
        opacity:0
      })
    });
  },[showContent]);

  return (
    <>
    <div className="svg flex items-center justify-center fixed top-0 left-0 z-[100] w-full h-screen overflow-hidden bg-[#000] ">
      <svg viewBox='0 0 800 600' preserveAspectRatio='xMidYMid slice'>
        <defs>
        <mask id="viMask">
          <rect width="100%" height="100%" fill='black'/>
            <g className='vi-mask-group'>
              <text
                x="50%"
                y="50%"
                fontSize='250'
                textAnchor='middle'
                fill='white'
                dominantBaseline='middle'
                fontFamily='Arial Black'
              >
                VI
              </text>
            </g>
        </mask>
      </defs>
      <image
        href='./bg.png' 
        width='100%'
        height='100%'
        preserveAspectRatio='xMidYMid slice'
        mask='url(#viMask)'
        />
      </svg>
    </div>
    {showContent && (
      <div className='main w-full' >
        <div className="landing w-full h-screen bg-black">
          <div className='navbar absolute top-0 left-0  z-[10] w-full py-10 px-10'>
            <div className="logo flex gap-5">
              <div className='lines flex flex-col gap-1.5'>
                <div className="line w-10 h-1 bg-white"></div>
                <div className="line w-7 h-1 bg-white"></div>
                <div className="line w-4 h-1 bg-white"></div>
              </div>
              <h1 className="text-4xl text-white leading-0 m-1.5">Rockstar</h1>
            </div>
          </div>
          
          <div  className='imagesdiv relative overflow-hidden w-full h-screen'>
            <img className="w-full sky scale-[1.1] absolute top-0 left-0 h-full object-cover" src="./sky.png" alt="" />
            <img className='w-full background scale-[1.1] absolute top-0 left-0 h-full object-cover' src="./bg.png" alt="" />
            <div className="text flex flex-col gap-1 text-white absolute top-6 left-1/2 -translate-x-1/2">
            <h1 className='text-[6rem] grand leading-none  -ml-16'>grand</h1>
            <h1 className='text-[6rem] theft leading-none ml-20'>theft</h1>
            <h1 className='text-[6rem] auto leading-none -ml-20'>auto</h1>
          </div>
            <img className="character absolute bottom-0 left-0 scale-[0.8] translate-y-110 translate-x-1/2" src="./girlbg.png" alt="" />
          </div>
          <div className="btmbar text-white absolute left-0 bottom-0 w-full py-15 px-10 bg-gradient-to-t from-black to-transparent">
            <div className="flex gap-5 items-center">
              <i className="text-4xl ri-arrow-down-line"></i>
              <h3 className='text-xl font-[Helvetica_Now_Display] text-white'>Scroll Down</h3>
            </div>
            <img className='h-[65px] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ' src="ps5.png" alt="" />
          </div>
        </div>
      </div>)}
    </>
    
  )
}

export default App