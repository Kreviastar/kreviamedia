import React from 'react'
import ProfileSide from '../../componenets/ProfileSide/ProfileSide'
import './Home.css'
import PostSide from '../../componenets/PostSide/PostSide'
import RightSide from '../../componenets/RightSide/RightSide'

const Home = () => {
  return (
     <div className="Home">
          <ProfileSide/>
          <PostSide/>
          <RightSide/>
     </div>
  )
}

export default Home