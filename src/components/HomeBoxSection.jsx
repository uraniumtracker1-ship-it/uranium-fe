import React from 'react'
import HomeBoxTable from './HomeBoxTable'
import HomeBoxIntraday from './HomeBoxIntraday'
import HomeBoxPressRelease from './HomeBoxPressRelease'

const HomeBoxSection = () => {
  return (
    <div className='pt-20 mt-10 bg-black1'>
      <div className='flex justify-between w-[85%] mx-auto border-2 border-white/15 p-7 py-8 rounded-xl shadow-xl'>
            <HomeBoxTable/>
            <HomeBoxIntraday/>
            <HomeBoxPressRelease/>
      </div>
    </div>
  )
}

export default HomeBoxSection
