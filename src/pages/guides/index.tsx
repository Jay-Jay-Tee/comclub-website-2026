import React from 'react';
import { Link } from 'react-router-dom';
import Blueprint from '../../components/Blueprint';
import '../../components/Blueprint.css';

// SoC's answer to Bizad Club's "Bizipedia": guides written by seniors, for the things students actually ask about.
function Guides() {
  return (
    <div className='plan-page'>
      <header className='plan-page-head'>
        <h1>SoC Guides</h1>
        <p>
          Everything seniors wish they knew, in one place. Quick links to portals
          still live on <Link to='/resources' className='underline'>Resources</Link>.
        </p>
      </header>

      <div className='plan-grid'>
        <Blueprint
          title='Freshie guide'
          needs='Seniors + Student Life wing'
          seenOn='Bizad Club (Freshie Life Guide), CDE Club (New to CDE?)'
        >
          First-week checklist (accounts, Canvas, NUSMods timetable, laptop), finding your way around COM1 to COM3,
          and how orientation works.
        </Blueprint>
        <Blueprint
          title='Module tips from seniors'
          needs='Seniors, one short write-up per module'
          seenOn='Bizad Club (searchable course reviews)'
        >
          Practical tips per module. Link each one to NUSMods for reviews instead of copying them.
        </Blueprint>
        <Blueprint
          title='Focus areas and specialisations'
          needs='Academic wing'
          seenOn='Bizad Club (major specialisation guides)'
        >
          Per degree (CS, IS, BZA, CEG, InfoSec): what the options are and how seniors picked theirs.
        </Blueprint>
        <Blueprint
          title='Exchange (SEP) guide'
          needs='Students back from exchange'
          seenOn='Bizad Club (SEP guide, Bizad Abroad)'
        >
          Popular partner universities for SoC, mapping modules, costs, and short write-ups from people who went.
        </Blueprint>
        <Blueprint title='Internships' needs='External Relations wing + seniors'>
          When applications open, resume and interview tips, and where SoC students have interned.
        </Blueprint>
        <Blueprint title='S/U guide' seenOn='Bizad Club (S/U options guide)'>
          How S/U works, which modules can be S/U-ed, and things to think about before using it.
        </Blueprint>
      </div>

      <div className='plan-section'>
        <Blueprint title='Search across guides' seenOn='Bizad Club, NUS Medical Society'>
          Once there are enough guides, a search box at the top of this page (and later the whole site).
        </Blueprint>
      </div>
    </div>
  );
}

export default Guides;
