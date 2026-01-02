import FeedWrapper from '@/components/feed-wrapper'
import StickyWrapper from '@/components/sticky-warpper' // Fixed potential typo
import React from 'react'
import LearnHeader from './learn-header'
import UserProgress from '@/components/user-progress'
import { getUserProgress } from '@/db/queries'
import { redirect } from 'next/navigation'

const page = async () => {
  const userProgressData=getUserProgress();

  const [userProgress]=await Promise.all([
    userProgressData
  ]);

  if(!userProgress || !userProgress.activeCourse){
redirect('/courses');
  }

  return (
    <div className='flex lg:flex-row-reverse gap-12 px-6'>
      <StickyWrapper>
     <UserProgress
       activeCourse={userProgress.activeCourse}
       hearts={userProgress.hearts}
       points={userProgress.points}
       hasActiveSubscription={false}
     
     />
        Sticky wrapper
        learn
      </StickyWrapper>
      <FeedWrapper>
    <LearnHeader title={userProgress.activeCourse.title}/>
           <div className='space-y-4'> 
            

            </div>   
      </FeedWrapper>
    </div>
  )
}

export default page
