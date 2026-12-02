import React from 'react';
import { GoArrowUpRight } from 'react-icons/go';
import Blueprint from '../../components/Blueprint';
import { DropStatus, MerchItem, drop, dropStatus, dropSummary, formatPrice, items, orderLink } from './merchData';
import '../../components/Blueprint.css';
import './index.css';

const STEPS = [
  { title: 'Pick here', copy: 'Browse the drop, check prices and the size guide.' },
  { title: 'Order on NUSync', copy: 'Log in with your NUS account and pay there. This site never sees your details.' },
  { title: 'Collect', copy: 'Collection time and place go up here once ordering closes.' },
];

function OrderButton({ item, status }: { item: MerchItem; status: DropStatus }) {
  const link = orderLink(item);

  if (item.soldOut) return <span className='merch-order merch-order--off'>Sold out</span>;
  if (status === 'open' && link) {
    return (
      <a className='merch-order' href={link} target='_blank' rel='noreferrer'>
        Order on NUSync
        <GoArrowUpRight aria-hidden='true' />
      </a>
    );
  }

  const label = {
    tbc: 'Coming soon',
    upcoming: 'Not open yet',
    open: 'Link coming soon',
    closed: 'Orders closed',
  }[status];
  return <span className='merch-order merch-order--off'>{label}</span>;
}

function Merch() {
  const status = dropStatus();

  return (
    <div className='plan-page merch-page'>
      <header className='plan-page-head'>
        <h1>Merch</h1>
        <p>{drop.name}. Browse here, order on NUSync.</p>
        <p className={`merch-status merch-status--${status}`}>{dropSummary(status)}</p>
      </header>

      <ol className='merch-steps'>
        {STEPS.map(({ title, copy }, index) => (
          <li key={title}>
            <span className='merch-step-number'>{index + 1}</span>
            <div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className='plan-section'>
        <h2>The drop</h2>
        <ul className='merch-grid'>
          {items.map((item) => (
            <li key={item.id} className='merch-card'>
              {item.image
                ? <img src={item.image} alt={item.name} className='merch-photo' />
                : <Blueprint title={`${item.name} photo`} needs='Product photos from the merch IC' tall />}
              <div className='merch-card-body'>
                <div className='merch-card-head'>
                  <h3>{item.name}</h3>
                  <span className='merch-price'>{formatPrice(item.price)}</span>
                </div>
                {item.description && <p>{item.description}</p>}
                {item.sizes.length > 0 && (
                  <ul className='merch-sizes' aria-label='Sizes'>
                    {item.sizes.map((size) => <li key={size}>{size}</li>)}
                  </ul>
                )}
                <OrderButton item={item} status={status} />
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className='plan-section plan-grid'>
        <Blueprint title='Size guide' needs='Measurements from the supplier' seenOn='Most merch stores'>
          Chest and length per size, in cm, with a note on fit (oversized or regular).
        </Blueprint>
        <Blueprint title='Merch FAQ' needs='Answers from the merch IC'>
          Can I change my order, what if I miss collection, can someone collect for me, refunds.
        </Blueprint>
        <Blueprint title='Past drops' seenOn='CDE Club (shirt sale on their homepage)'>
          Photos of earlier designs, so people know what the club has made before.
        </Blueprint>
      </div>
    </div>
  );
}

export default Merch;
