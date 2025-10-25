import HeroBanner from '@/components/home/component-home/HeroBanner';
import React from 'react';
import SessionDescription from '@/components/home/SessionDescription';
import SessionCourse from '@/components/home/SessionCourse';
import SessionChallenge from '@/components/home/SessionChallenge';
import SessionFeedback from '@/components/home/SessionFeedback';
import SessionAboutUs from '@/components/home/SessionAboutUs';
import SessionContact from '@/components/home/SessionContact';
import SessionCourseBanner from '@/components/home/SessionCourseBanner';
import SessionRegister from '@/components/home/SessionRegister';

function HomePage() {
  return (
    <div className='bg-primary-50 pb-32 overflow-hidden'>
      <HeroBanner />
      <SessionDescription />
      <SessionCourseBanner />
      <SessionCourse />
      <SessionChallenge />
      <SessionContact />
      <SessionAboutUs />
      <SessionFeedback />
      <SessionRegister />
    </div>
  );
}

export default HomePage;
