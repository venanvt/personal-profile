import React from 'react';
import profile from '../assets/images/vena.jpg';

function ProfileCard() {
  return (
    <div className="flex justify-center">
      <img
        src={profile}
        alt="Profile"
        className="w-56 h-56 sm:w-64 sm:h-64 rounded-2xl object-cover"
        style={{
          border: '4px solid #E0EAFE',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)'
        }}
      />
    </div>
  );
}

export default ProfileCard;