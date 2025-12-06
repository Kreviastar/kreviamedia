import React, { useState } from "react";
import "./InfoCard.css";
import { UilPen } from "@iconscout/react-unicons";
import ProfileModel from "../ProfileModel/ProfileModel";

const InfoCard = () => {
  const [modalOpened, setModalOpened] = useState(false);

  return (
    <div className="InfoCard">
      <div className="infoHead">
        <h4>Your Info</h4>
        <UilPen
          width="2rem"
          height="1.2rem"
          style={{ cursor: "pointer" }}
          onClick={() => setModalOpened(true)}
        />
      </div>

      {/* Modal placed OUTSIDE */}
      <ProfileModel
        modalOpened={modalOpened}
        setModalOpened={setModalOpened}
      />

      <div className="info">
        <span><b>Status: </b> In Relationship</span>
      </div>

      <div className="info">
        <span><b>Lives in: </b> alifonia</span>
      </div>

      <div className="info">
        <span><b>Works at: </b> Texas</span>
      </div>

      <button className="button logout-button">Logout</button>
    </div>
  );
};

export default InfoCard;
