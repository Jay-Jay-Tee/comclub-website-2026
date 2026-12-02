import React from 'react';
import { Link } from 'react-router-dom';
import Blueprint from '../../components/Blueprint';
import { storeSummary } from '../merch/merchData';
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

// Real: a strip pointing to the merch shop.
export function HomeMerchTeaser() {
  return (
    <div className='home-merch'>
      <div>
        <h2>Merch</h2>
        <p>{storeSummary()}</p>
      </div>
      <Link to='/merch' className='home-button home-button--primary'>Shop merch</Link>
    </div>
  );
}
