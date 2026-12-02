import React from 'react';
import { Link } from 'react-router-dom';
import Blueprint from '../../components/Blueprint';
import '../../components/Blueprint.css';

function Welfare() {
  return (
    <div className='plan-page'>
      <header className='plan-page-head'>
        <h1>Welfare</h1>
        <p>Looking after SoC students, through exam season and everything else.</p>
      </header>

      <div className='plan-grid'>
        <Blueprint
          title='Welfare pack drops'
          needs='Welfare team: dates, locations, how to claim'
          seenOn='CDE Club (exam welfare on their homepage), NUS Law Club'
        >
          The next drop up top, with when, where and what to bring. Past drops below with photos.
        </Blueprint>
        <Blueprint title='What the welfare team does' needs='Welfare team' seenOn='Bizad Club (BizCare), NUS Law Club'>
          Who they are, what they run through the year, and how to get involved.
        </Blueprint>
        <Blueprint title='Get support' needs='Welfare team to choose the official NUS links'>
          Where to go for counselling, wellbeing and academic help at NUS, with official links only.
        </Blueprint>
      </div>

      <div className='plan-section plan-links'>
        <h2>Talk to us</h2>
        <Link to='/feedback'>Send the committee a message</Link>
      </div>
    </div>
  );
}

export default Welfare;
