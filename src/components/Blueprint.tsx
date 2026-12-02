import React from 'react';
import './Blueprint.css';

interface BlueprintProps {
  /** What this part of the page is, e.g. 'Committee group photo'. */
  title: string;
  /** What goes here, in a sentence or two. */
  children?: React.ReactNode;
  /** Who has to supply the content before it can be built. */
  needs?: string;
  /** Which club's site does this well, for reference. */
  seenOn?: string;
  /** Taller box for big parts such as photos. */
  tall?: boolean;
}

/**
 * A placeholder for a planned part of the site, drawn like a blueprint so it is obvious it isn't finished.
 * Used on the blueprint/site-plan branch to show where each planned feature will sit; swap each one for the
 * real thing as it gets built. See /blueprint for the full list.
 */
function Blueprint({ title, children, needs, seenOn, tall = false }: BlueprintProps) {
  return (
    <div className={`blueprint${tall ? ' blueprint--tall' : ''}`} role='note' aria-label={`Planned: ${title}`}>
      <span className='blueprint-kicker'>{'// planned'}</span>
      <h4>{title}</h4>
      {children && <div className='blueprint-body'>{children}</div>}
      {(needs || seenOn) && (
        <dl className='blueprint-meta'>
          {needs && (
            <div>
              <dt>Needs</dt>
              <dd>{needs}</dd>
            </div>
          )}
          {seenOn && (
            <div>
              <dt>Seen on</dt>
              <dd>{seenOn}</dd>
            </div>
          )}
        </dl>
      )}
    </div>
  );
}

export default Blueprint;
