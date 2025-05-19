
import React from 'react'
import SidebarImage from './SidebarImage'
import Header from './Header'
import FlashSales from './FlashSales'
import Catagory from './Catagory'
import Flash from './Flash'
import ProductCards from './ProductCards'
import FeaturedSection from './FeatureSection'
import Footer from '../Footer'






const Home = () => {
  return (
    <div>
    <Header/>
    <SidebarImage/>
    <FlashSales/>
    <Catagory/>
    <Flash/>
    <img  className='m-35 w-250  mt-5' src='/src/assets/Hnadfree.png'/>
    <ProductCards/>
  <FeaturedSection/>
  
    <Footer/>
      
    </div>
  )
} 

export default Home
