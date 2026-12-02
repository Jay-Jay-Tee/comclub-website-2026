import { format, isAfter, isBefore, parseISO } from 'date-fns';
import data from './merch.json';
import { asset } from '../../lib/asset';

/*
 * How merch works with NUSync
 * ---------------------------
 * This site never takes orders or payments. It is the shop window: photos, prices, sizes and when the drop is
 * open. Ordering and payment happen on NUSync, so every "Order" button just opens the NUSync link for that item
 * (or for the whole drop, if NUSync only gives one link). Nothing about the buyer touches this site.
 *
 * To run a drop, edit merch.json only:
 *   drop.orderUrl    the NUSync link for the drop (used when an item has no link of its own)
 *   drop.opens       when ordering opens, e.g. "2027-01-12T10:00:00+08:00"
 *   drop.closes      when ordering closes
 *   drop.collection  where and when to collect, shown once orders close
 *   items[].orderUrl the NUSync link for that item, if NUSync has one per item
 *   items[].soldOut  true to mark an item sold out
 *   items[].image    a path under /public, e.g. "/merch/tee.jpg"
 * The page works out "opens soon / open / closed" from the dates, so nobody has to edit code to open a drop.
 */

export interface MerchItem {
  id: string;
  name: string;
  description: string;
  price: number | null;
  sizes: string[];
  image: string;
  orderUrl: string;
  soldOut: boolean;
}

export interface MerchDrop {
  name: string;
  orderUrl: string;
  opens: string;
  closes: string;
  collection: string;
}

export type DropStatus = 'tbc' | 'upcoming' | 'open' | 'closed';

export const drop: MerchDrop = data.drop;
export const items: MerchItem[] = data.items.map((item) => ({ ...item, image: item.image ? asset(item.image) : '' }));

const formatDate = (iso: string) => format(parseISO(iso), 'd MMM, h:mm a');

export function dropStatus(now: Date = new Date()): DropStatus {
  if (!drop.opens || !drop.closes) return 'tbc';
  if (isBefore(now, parseISO(drop.opens))) return 'upcoming';
  if (isAfter(now, parseISO(drop.closes))) return 'closed';
  return 'open';
}

/** One line describing where the drop is at, for the page header and the homepage teaser. */
export function dropSummary(status: DropStatus = dropStatus()): string {
  switch (status) {
    case 'upcoming':
      return `Orders open ${formatDate(drop.opens)}`;
    case 'open':
      return `Ordering is open until ${formatDate(drop.closes)}`;
    case 'closed':
      return drop.collection ? `Orders are closed. Collection: ${drop.collection}` : 'Orders are closed';
    default:
      return 'Next drop: dates to be announced';
  }
}

/** The NUSync link for an item, falling back to the drop's link. */
export const orderLink = (item: MerchItem) => item.orderUrl || drop.orderUrl;

export const formatPrice = (price: number | null) => (price === null ? 'Price TBC' : `$${price.toFixed(2)}`);
