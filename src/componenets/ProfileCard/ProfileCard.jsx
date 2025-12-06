import React from 'react'
import blog from '../../img/blog95.jpg'
import profile from '../../img/profile-11.jpg'
import './ProfileCard.css'

const ProfileCard = () => {
    const ProfilePage = true;

    return (
        <div className="ProfileCard">
            <div className="ProfileImages">
                <img src={blog} alt="" />
                <img src={profile} alt="" />
            </div>

            <div className="ProfileName">
                <span>Krevia Hart</span>
                <span>Senior Web Developer</span>
            </div>

            <div className="followStatus">
                <hr />
                <div className="followContainer">
                    <div className="follow">
                        <span>6,980</span>
                        <span>followers</span>
                    </div>

                    <div className="vl"></div>

                    <div className="follow">
                        <span>1</span>
                        <span>following</span>
                    </div>

                    {ProfilePage && (
                        <div className="vl">
                            <div className="follow">
                                <span>3</span>
                                <span>Posts</span>
                            </div>
                        </div>
                    )}
                </div>
                <hr />
            </div>

            {!ProfilePage && <span>My Profile</span>}
        </div>
    )
}

export default ProfileCard
