import React, { useState, useRef } from 'react';
import './PostShare.css';
import profile from '../../img/profile-11.jpg';
import { UilScenery, UilPlayCircle, UilLocationPoint, UilSchedule, UilTimes } from '@iconscout/react-unicons';

const PostShare = () => {
  const [image, setImage] = useState(null);
  const imageRef = useRef();

  const onImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setImage(URL.createObjectURL(file));
  };

  return (
    <div className="PostShare">
      <img src={profile} alt="" />

      <div>
        <input type="text" placeholder="What is on your mind?" />

        <div className="postOptions">
          <div 
            className="option"
            style={{ color: "var(--photo)" }}
            onClick={() => imageRef.current.click()}
          >
            <UilScenery />
            Photo
          </div>

          <div className="option" style={{ color: "var(--video)" }}>
            <UilPlayCircle />
            Video
          </div>

          <div className="option" style={{ color: "var(--location)" }}>
            <UilLocationPoint />
            Location
          </div>

          <div className="option" style={{ color: "var(--schedule)" }}>
            <UilSchedule />
            Schedule
          </div>

          <button className="button fc-button">
            Share
          </button>

          {/* Hidden file input */}
          <input
            type="file"
            name="myImage"
            ref={imageRef}
            onChange={onImageChange}
            style={{ display: 'none' }}
            accept="image/*"
          />
        </div>

        {/* Preview Image */}
        {image && (
          <div className="previewImage">
            <UilTimes  onClick={() => setImage(null)}/>
            <img src={image} alt="Preview" />
         
          </div>
        )}
      </div>
    </div>
  );
};

export default PostShare;
