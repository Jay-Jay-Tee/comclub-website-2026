import React from 'react';
import Blueprint from '../../components/Blueprint';
import '../../components/Blueprint.css';

function Sponsors() {
  return (
    <div className='plan-page'>
      <header className='plan-page-head'>
        <h1>Our sponsors</h1>
        <p>The partners who help us run events for every SoC undergraduate.</p>
      </header>

      <div className='plan-stack'>
        <Blueprint
          title='Sponsor tiers and logos'
          needs='Sponsor list and logos from External Relations'
          seenOn='NUS Law Club (tiers such as Diamond, with a short blurb per sponsor)'
          tall
        >
          A thank-you note, then each sponsor&#39;s logo and a line on what they supported, grouped by tier.
        </Blueprint>
        <Blueprint title='Partner with us' needs='External Relations: what sponsors get' seenOn='NUS Law Club'>
          What sponsoring gets a company (reach, events, booths) and who to email. For now:{' '}
          <a href='mailto:connect@nuscomputing.com'>connect@nuscomputing.com</a>.
        </Blueprint>
      </div>
    </div>
  );
}

export default Sponsors;
