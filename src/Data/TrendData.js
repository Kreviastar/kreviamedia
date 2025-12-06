import React from 'react'
import './TrendCard.css'
import { TrendData } from '../../Data/PostsData'

const TrendCard = () => {
  return (
    <div className="TrendCard">
      <h3>Trend for you</h3>

      {TrendData.map((trend, index) => {
        return (
          <div className="trend" key={index}>
            <span>#{trend.name}</span>
            <span>{trend.shares} shares</span>
          </div>
        );
      })}
    </div>
  )
}

export default TrendCard
