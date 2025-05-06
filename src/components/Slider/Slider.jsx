// import React from 'react';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import 'swiper/css';
// import 'swiper/css/effect-fade';
// import 'swiper/css/pagination';
// import 'swiper/css/navigation';
// import imageOne from "../../../public/assets/images/Mutton1.jpg"
// import imageTwo from "../../../public/assets/images/Mutton2.jpg"
// import imageThree from "../../../public/assets/images/Mutton5.jpg"
// import imageFour from "../../../public/assets/images/Chicken2.jpg"
// import imageFive from "../../../public/assets/images/Mutton6.jpg"
// import imageSix from "../../../public/assets/images/Chicken2.jpg"

// import '../../app/globals.css';
// // import required modules
// import { EffectFade, Pagination, Navigation, Autoplay } from 'swiper/modules';
// import Image from 'next/image';

// export default function Slider() {
//     return (
//         <div style={{ height: '500px' }}>
//             <Swiper
//                 autoplay={{ delay: 2000, disableOnInteraction: false }}
//                 speed={3000}  // Adjust the speed for your preference
//                 effect={'fade'}  // Use the 'fade' effect for smooth transition
//                 grabCursor={true}
//                 modules={[EffectFade, Pagination, Navigation, Autoplay]}
//                 className="mySwiper"
//             >
//                 <SwiperSlide>
//                     <Image src={imageOne} alt='/' style={{ width: "100%", height: "100%", display: "block", }} className='slider-img' />
//                 </SwiperSlide>
//                 <SwiperSlide>
//                     <Image src={imageTwo} alt='/' style={{ width: "100%", height: "100%", display: "block" }} className='slider-img' />
//                 </SwiperSlide>
//                 <SwiperSlide>
//                     <Image src={imageThree} alt='/' style={{ width: "100%", height: "100%", display: "block" }} className='slider-img' />
//                 </SwiperSlide>
//                 <SwiperSlide>
//                     <Image src={imageFour} alt='/' style={{ width: "100%", height: "100%", display: "block" }} className='slider-img' />
//                 </SwiperSlide>
//                 <SwiperSlide>
//                     <Image src={imageFive} alt='/' style={{ width: "100%", height: "100%", display: "block" }} className='slider-img' />
//                 </SwiperSlide>
//                 <SwiperSlide>
//                     <Image src={imageSix} alt='/' style={{ width: "100%", height: "100%", display: "block" }} className='slider-img' />
//                 </SwiperSlide>

//             </Swiper>
//         </div>
//     );
// }





// import React, { useRef, useState } from 'react';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import 'swiper/css';
// import 'swiper/css/pagination';
// import 'swiper/css/navigation';
// import '../../app/globals.css';
// import { EffectFade, Pagination, Navigation, Autoplay, Parallax } from 'swiper/modules';

// export default function App() {
//     return (
//         <>
//             <Swiper
//                 style={{
//                     '--swiper-navigation-color': '#fff',
//                     '--swiper-pagination-color': '#fff',
//                 }}
//                 parallax={true}
//                 autoplay={{ delay: 2000, disableOnInteraction: false }}
//                 speed={1000}  // Adjust the speed for your preference
//                 effect={'fade'}  // Use the 'fade' effect for smooth transition
//                 grabCursor={true}
//                 modules={[EffectFade, Parallax, Pagination, Navigation, Autoplay]}
//                 className="mySwiper"
//             >
//                 <div
//                     slot="container-start"
//                     className="parallax-bg"
//                     style={{
//                         'background-image':
//                             'url(https://swiperjs.com/demos/images/nature-1.jpg)',
//                     }}
//                     data-swiper-parallax="-23%"
//                 ></div>
//                 <SwiperSlide>
//                     <div className="title" data-swiper-parallax="-300">
//                         Slide 1
//                     </div>
//                     <div className="subtitle" data-swiper-parallax="-200">
//                         Subtitle
//                     </div>
//                     <div className="text" data-swiper-parallax="-100">
//                         <p>
//                             Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam
//                             dictum mattis velit, sit amet faucibus felis iaculis nec. Nulla
//                             laoreet justo vitae porttitor porttitor. Suspendisse in sem justo.
//                             Integer laoreet magna nec elit suscipit, ac laoreet nibh euismod.
//                             Aliquam hendrerit lorem at elit facilisis rutrum. Ut at
//                             ullamcorper velit. Nulla ligula nisi, imperdiet ut lacinia nec,
//                             tincidunt ut libero. Aenean feugiat non eros quis feugiat.
//                         </p>
//                     </div>
//                 </SwiperSlide>
//                 <SwiperSlide>
//                     <div className="title" data-swiper-parallax="-300">
//                         Slide 2
//                     </div>
//                     <div className="subtitle" data-swiper-parallax="-200">
//                         Subtitle
//                     </div>
//                     <div className="text" data-swiper-parallax="-100">
//                         <p>
//                             Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam
//                             dictum mattis velit, sit amet faucibus felis iaculis nec. Nulla
//                             laoreet justo vitae porttitor porttitor. Suspendisse in sem justo.
//                             Integer laoreet magna nec elit suscipit, ac laoreet nibh euismod.
//                             Aliquam hendrerit lorem at elit facilisis rutrum. Ut at
//                             ullamcorper velit. Nulla ligula nisi, imperdiet ut lacinia nec,
//                             tincidunt ut libero. Aenean feugiat non eros quis feugiat.
//                         </p>
//                     </div>
//                 </SwiperSlide>
//                 <SwiperSlide>
//                     <div className="title" data-swiper-parallax="-300">
//                         Slide 3
//                     </div>
//                     <div className="subtitle" data-swiper-parallax="-200">
//                         Subtitle
//                     </div>
//                     <div className="text" data-swiper-parallax="-100">
//                         <p>
//                             Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam
//                             dictum mattis velit, sit amet faucibus felis iaculis nec. Nulla
//                             laoreet justo vitae porttitor porttitor. Suspendisse in sem justo.
//                             Integer laoreet magna nec elit suscipit, ac laoreet nibh euismod.
//                             Aliquam hendrerit lorem at elit facilisis rutrum. Ut at
//                             ullamcorper velit. Nulla ligula nisi, imperdiet ut lacinia nec,
//                             tincidunt ut libero. Aenean feugiat non eros quis feugiat.
//                         </p>
//                     </div>
//                 </SwiperSlide>
//             </Swiper>
//         </>
//     );
// }
// Import necessary modules from Next.js and Material-UI

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Box, Typography } from '@mui/material';

// Import required modules from Swiper
import { EffectFade, Pagination, Navigation, Autoplay, Parallax } from 'swiper/modules';
import 'swiper/css/effect-fade';
// Import your images using next/image
import Image from 'next/image';
import imageOne from '../../../public/assets/images/Mutton1.jpg';
import imageTwo from '../../../public/assets/images/Mutton2.jpg';
import imageThree from '../../../public/assets/images/Mutton5.jpg';
import imageFour from '../../../public/assets/images/Chicken2.jpg';
import imageFive from '../../../public/assets/images/Mutton6.jpg';
import imageSix from '../../../public/assets/images/Chicken2.jpg';
import buggyKnifeImg from '../../../public/assets/images/buggyKnife.png';

// Define the slider component
export default function Slider() {
    // Define an array with slide data
    const slidesData = [
        { image: imageOne, title: 'Quality Mutton', subtitle: 'Meat On Wheel ', text: 'Introducing  our new name into food market', image2: buggyKnifeImg },
        { image: imageTwo, title: 'Quality Beef', subtitle: 'Meat On Wheel ', text: 'Introducing  our new name into food market', image2: buggyKnifeImg },
        { image: imageThree, title: 'Quality Fish', subtitle: 'Meat On Wheel ', text: 'Introducing  our new name into food market', image2: buggyKnifeImg },
        // { image: imageFour, title: 'Slide 4', subtitle: 'Meat On Wheel ', text: 'Introducing  our new name into food market', image2: buggyKnifeImg },
        // { image: imageFive, title: 'Slide 5', subtitle: 'Meat On Wheel ', text: 'Introducing  our new name into food market', image2: buggyKnifeImg },
        { image: imageSix, title: 'Quality Chicken', subtitle: 'Meat On Wheel ', text: 'Introducing  our new name into food market', image2: buggyKnifeImg },
    ];

    return (
        <div style={{}}>
            <Swiper
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                loop={true}
                speed={3000}
                effect={'fade'}
                grabCursor={true}
                modules={[EffectFade, Pagination, Navigation, Autoplay, Parallax]}
                className="mySwiper"
            >
                {slidesData.map(({ image, image2, title, subtitle, text }, index) => (
                    <SwiperSlide key={index} >
                        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", width: "100%" }}>
                            <Image src={image} style={{ width: "100%", objectFit: "cover", }} alt="/" />
                            <Box sx={{
                                width: "100%", height: "100%",
                                position: "absolute",
                                top: 0,
                                display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column",
                                background: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5))',
                            }}>
                                <Image src={image2} style={{
                                    width: "160px", height: "160px", objectFit: "contain",
                                }} alt="/" />
                                <Box sx={{ textAlign: "center" }}>
                                    <Typography
                                        sx={{
                                            color: "white",
                                            fontSize: {
                                                lg: "65px", md: "50px", sm: "40px", xs: "35px"
                                            },
                                            fontFamily: "Dancing Script"
                                        }}
                                    >
                                        {title}
                                    </Typography>
                                    <Typography
                                        sx={{
                                            mt: 1,
                                            color: "white",
                                            fontSize: {
                                                lg: "110px", md: "65px", sm: "55px", xs: "35px"
                                            },
                                            fontFamily: "lato",
                                            fontStyle: "italic",
                                            fontWeight: "600"
                                        }}
                                    >
                                        <span style={{ color: "#920802" }}>{subtitle.charAt(0)}</span>
                                        {subtitle.slice(1)}

                                    </Typography>
                                    <Typography
                                        sx={{
                                            maxWidth: "700px",
                                            mt: 2,
                                            color: "white",
                                            fontSize: {
                                                lg: '45px', md: "35px", sm: "25px", xs: "20px"
                                            },
                                            fontFamily: "Dancing Script"
                                        }}
                                    >
                                        {text}
                                    </Typography>
                                </Box>
                            </Box>
                        </Box>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div >
    );
}
