import React from 'react'
import './home.css'
import Header from '../../components/header/header'
import ExporeMenu from '../../components/ExploreMenu/exploremenu'
import FoodDisplay from '../../components/foodDisplay/foodDisplay'
import { useState } from 'react'
import AppDownload from '../../components/AppDownload/AppDownload'
const Home = () => {

   const [category,setCategory] = useState("All");


  return (
    <div>
      <Header/>
      <ExporeMenu  category={category} setCategory={setCategory}/>
      <FoodDisplay category={category}/>
      <AppDownload/>
    </div>
  )
}

export default Home
