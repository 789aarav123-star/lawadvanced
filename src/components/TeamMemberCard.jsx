'use client';

import { useState } from 'react';

export default function TeamMemberCard({ member }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="team__card">
      <div className="team__card-avatar">
        {!imgError ? (
          <img
            src={`/images/team/${member.image}`}
            alt={member.name}
            className="team__card-photo"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : null}
        <span className="team__card-initials" style={{ display: imgError ? 'flex' : 'none' }}>
          {member.initials}
        </span>
      </div>
      <div className="team__card-info">
        <h3 className="team__card-name">{member.name}</h3>
        <div className="team__card-sep" />
        <span className="team__card-role">{member.role}</span>
        {member.phone && (
          <a href={`tel:+977${member.phone}`} className="team__card-phone">
            <i className="fas fa-phone" style={{ fontSize: '0.6rem', marginRight: 4 }} />
            {member.phone}
          </a>
        )}
      </div>
    </div>
  );
}
