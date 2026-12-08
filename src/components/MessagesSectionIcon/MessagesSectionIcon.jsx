import React from 'react';
import { SectionIconMark } from '../../assets/icons';
import './MessagesSectionIcon.css';

// "Icon/Section · Announcements" from the design system: a page, a blue bar and
// a mark, inside the 40px brand-subtle badge of the section header.
const MessagesSectionIcon = () => (
  <span className="messages-section-icon" aria-hidden="true">
    <span className="messages-section-icon__art">
      <span className="messages-section-icon__page" />
      <span className="messages-section-icon__bar" />
      <span className="messages-section-icon__mark">
        <SectionIconMark focusable="false" />
      </span>
    </span>
  </span>
);

export default MessagesSectionIcon;
