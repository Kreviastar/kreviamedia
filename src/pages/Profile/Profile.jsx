import React from 'react'
import './Profile.css'
import ProfileLeft from '../../componenets/ProfileLeft/ProfileLeft'
import ProfileCard from '../../componenets/ProfileCard/ProfileCard'
import PostSide from '../../componenets/PostSide/PostSide'
import RightSide from '../../componenets/RightSide/RightSide'

const Profile = () => {
  return (
      <div className="Profile">
           <ProfileLeft/>

           <div className="Profile-center">
               <ProfileCard/>
               <PostSide/>
           </div>

           <RightSide/>
      </div>
  )
}

export default Profile 