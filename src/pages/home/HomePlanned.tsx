import React from 'react';
import Blueprint from '../../components/Blueprint';
import '../../components/Blueprint.css';
import './HomePlanned.css';

// Planned homepage parts that sit right under the hero.
export function HomeStartHere() {
  return (
    <div className='home-plan'>
      <Blueprint
        title='Impact numbers'
        needs='Real figures: members, orientation attendees, Flag Day raised, events a year'
        seenOn='Bizad Club ("Numbers that carry a community")'
      >
        A row of four big numbers that show what the club does, counted up as they scroll into view.
      </Blueprint>
      <Blueprint
        title='New to SoC?'
        needs='Freshie guide content (see /guides)'
        seenOn='CDE Club ("New to CDE?")'
      >
        A short welcome for freshies with three links: the freshie guide, orientation, and our Telegram.
      </Blueprint>
    </div>
  );
}
