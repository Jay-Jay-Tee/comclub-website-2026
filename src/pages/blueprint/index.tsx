import React from 'react';
import { Link } from 'react-router-dom';
import '../../components/Blueprint.css';
import './index.css';

// Everything planned for the site, from comparing it with the other NUS faculty clubs' sites (Dec 2026).
// Each row says where it will live; the dashed "planned" boxes on those pages are the placeholders.
const PLAN = [
  {
    area: 'New pages',
    rows: [
      {
        what: 'Merch shop: real NUSync catalogue and stock, buy on NUSync',
        where: '/merch',
        status: 'Built, needs photos',
      },
      {
        what: 'SoC Guides (freshie, modules, focus areas, SEP, internships, S/U)',
        where: '/guides',
        status: 'Planned',
      },
      { what: 'Welfare: pack drops, support, the welfare team', where: '/welfare', status: 'Planned' },
      { what: 'Sponsors and partner with us', where: '/sponsors', status: 'Planned' },
      { what: 'Elections: current election, candidates, documents', where: '/elections', status: 'Documents linked' },
    ],
  },
  {
    area: 'Home',
    rows: [
      { what: 'Impact numbers (members, orientation, Flag Day raised)', where: '/', status: 'Planned' },
      { what: 'New to SoC? entry for freshies', where: '/', status: 'Planned' },
      { what: 'Merch drop teaser', where: '/', status: 'Built' },
    ],
  },
  {
    area: 'About',
    rows: [
      { what: 'Committee group photo', where: '/about#committee', status: 'Planned' },
      { what: 'What each wing does', where: '/about#committee', status: 'Planned' },
      { what: 'Past committees archive (since 1998)', where: '/about#committee-tree', status: 'Planned' },
    ],
  },
];

function BlueprintIndex() {
  return (
    <div className='plan-page'>
      <header className='plan-page-head'>
        <h1>Site blueprint</h1>
        <p>
          What we plan to add, and where it goes. Dashed boxes marked{' '}
          <code className='blueprint-code'>{'// planned'}</code> on each page are placeholders.
        </p>
      </header>

      {PLAN.map(({ area, rows }) => (
        <div key={area} className='plan-section'>
          <h2>{area}</h2>
          <table className='blueprint-table'>
            <thead>
              <tr>
                <th>What</th>
                <th>Where</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ what, where, status }) => (
                <tr key={what}>
                  <td>{what}</td>
                  <td><Link to={where}>{where}</Link></td>
                  <td>{status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

export default BlueprintIndex;
