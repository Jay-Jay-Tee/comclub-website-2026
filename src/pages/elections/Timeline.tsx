import React, { useEffect, useState } from 'react';
import { TimelineEvents } from './constants';

export interface TimelineEvent {
  title: string;
  date: string;
  description: React.ReactNode;
  /** When the stage starts and ends. With these, the timeline marks past, current and upcoming stages. */
  start?: Date;
  end?: Date;
}

type Stage = 'done' | 'now' | 'next';

function stageOf(event: TimelineEvent, now: Date): Stage | undefined {
  if (!event.start) {
    return undefined;
  }
  const end = event.end ?? event.start;
  if (now >= end) {
    return 'done';
  }
  return now >= event.start ? 'now' : 'next';
}

/** The current time, refreshed every minute so an open page moves on by itself. */
function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);
  return now;
}

const dotClass: Record<Stage | 'plain', string> = {
  plain: 'bg-[#e58e26]',
  done: 'bg-gray-300',
  now: 'bg-[#e58e26] ring-4 ring-orange-200',
  next: 'bg-white border-2 border-[#e58e26]',
};

interface TimelineProps {
  events?: TimelineEvent[];
  blurb?: React.ReactNode;
}

function Timeline({ events = TimelineEvents, blurb }: TimelineProps) {
  const now = useNow();

  return (
    <div className='relative h-full mt-4 mb-8'>
      <div className='max-w-5xl py-4 mx-auto'>
        <div className='grid gap-4 sm:grid-cols-12'>
          <div className='col-span-12 sm:col-span-3'>
            <div
              className='text-center sm:text-left mb-14 before:block before:w-24 before:h-3
                before:mb-5 before:rounded-md before:mx-auto sm:before:mx-0 before:bg-[#365486]'
            >
              <h3 className='text-3xl font-semibold pb-2'>Timeline</h3>
              {blurb ?? (
                <span
                  className='text-sm tracking-wide font-medium
                  dark:text-gray-600'
                >
                  The election will run through the first half of{' '}
                  <span className='text-primary font-bold'>
                    AY26/27 Semester 1
                  </span>
                  . Do take note of key dates and events. For more information
                  about each phase, check out our{' '}
                  <a href='#faq-section' className='text-[#365486] font-bold'>
                    FAQ
                  </a>{' '}
                  section!
                </span>
              )}
            </div>
          </div>
          <div className='relative col-span-12 px-4 space-y-6 sm:col-span-9'>
            <div
              className='col-span-12 space-y-12 relative px-4 sm:col-span-8 sm:space-y-8 before:absolute
                before:top-2 before:bottom-0 before:w-0.5 before:-left-3
                before:dark:bg-gray-300 translate-x-[20px] sm:translate-x-0'
            >
              {events.map((event, index) => {
                const stage = stageOf(event, now);
                return (
                  <div
                    key={index}
                    className={`flex flex-col relative ${stage === 'done' ? 'text-gray-400' : ''}`}
                    aria-current={stage === 'now' ? 'step' : undefined}
                  >
                    <span className='absolute top-2 left-[-35px] z-[1] w-4 h-4'>
                      {stage === 'now' && (
                        <span className='absolute inset-0 rounded-full bg-[#e58e26] opacity-60 animate-ping'></span>
                      )}
                      <span className={`absolute inset-0 rounded-full ${dotClass[stage ?? 'plain']}`}></span>
                    </span>
                    <h3 className={`text-xl font-semibold tracking-wide ${stage === 'now' ? 'text-primary' : ''}`}>
                      {event.title}
                      {stage === 'now' && (
                        <span className='ml-3 align-middle text-xs font-bold uppercase tracking-wide text-[#e58e26]'>
                          Now
                        </span>
                      )}
                    </h3>
                    <time className={`text-xs p-2 tracking-wide uppercase ${stage === 'done' ? '' : 'text-gray-600'}`}>
                      {event.date}
                    </time>
                    <p className='mt-3'>{event.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Timeline;
