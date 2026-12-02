import React from 'react';
import Blueprint from '../../components/Blueprint';
import { asset } from '../../lib/asset';
import '../../components/Blueprint.css';

// These files already live in public/elections; the page just makes them findable.
const DOCUMENTS = [
  { label: 'NUS Computing Club Constitution', file: 'NUS Computing Club Constitution.pdf' },
  { label: 'Election Standing Orders AY2026/27', file: 'AY2026_27_Computing_Club_Election_Standing_Orders.pdf' },
  {
    label: 'Constituent Club Management Committee Election Regulations',
    file: 'Constituent_Club_Management_Committee_Election_Regulations_Rev_Ed.pdf',
  },
  { label: '29th MC roles and responsibilities', file: '29th_MC_Roles_and_Responsibilities.pdf' },
  { label: '29th MC roles chart', file: '29th_MC_Roles_Chart.png' },
];

const docLink = (file: string) => asset(`/elections/${encodeURIComponent(file)}`);

function Elections() {
  return (
    <div className='plan-page'>
      <header className='plan-page-head'>
        <h1>Elections</h1>
        <p>How the Management Committee is chosen, and how to run for it.</p>
      </header>

      <div className='plan-grid'>
        <Blueprint
          title='Current election'
          needs='Elections committee: timeline, open positions, forms'
          seenOn='Science Club (47th Elections page), CDE Club'
        >
          Key dates (nominations, campaigning, voting), open positions, and the nomination forms for this year.
        </Blueprint>
        <Blueprint title='Meet the candidates' needs='Candidate photos and manifestos'>
          A card per candidate with their photo, position and manifesto, shown during campaigning.
        </Blueprint>
        <Blueprint title='Results'>
          Posted here once counting is done, then rolled into the About page.
        </Blueprint>
      </div>

      <div className='plan-section plan-links'>
        <h2>Documents</h2>
        {DOCUMENTS.map(({ label, file }) => (
          <a key={file} href={docLink(file)} target='_blank' rel='noreferrer'>{label}</a>
        ))}
      </div>
    </div>
  );
}

export default Elections;
