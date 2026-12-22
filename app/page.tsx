import React from 'react'
import HeroBanner1 from "./component/HeroBanner1" 
import WeddingStoryWall from './component/WeddingStoryWall'
import BirthdayDateSectio from './component/BirthdayDateSectio'
import BirthdayCakeSection from "./component/BirthdayCakeSection";
import HangingPhotoGallery from "./component/HangingPhotoGallery";
import BirthdayLoveLetter from "./component/BirthdayLoveLetter";
import NidhiPalacePhotoSection from "./component/NidhiPalacePhotoSection"
export default function page() {
  return (
    <div>
      <HeroBanner1 /> 
      <WeddingStoryWall/>
      <BirthdayDateSectio/>
         <BirthdayCakeSection />
         <HangingPhotoGallery/>
         <BirthdayLoveLetter />
         <NidhiPalacePhotoSection/>

    </div>
  )
}
