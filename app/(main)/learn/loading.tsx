import React from 'react'

const SkeletonCard = () => {
  return (
    // Matches the card's outer dimensions and styling
    <div className='h-full border-2 rounded-xl border-b-4 p-3 pb-6 min-h-[217px] min-w-[200px] flex flex-col items-center justify-between'>
      {/* Image Placeholder */}
      <div className='h-[70px] w-[93px] rounded-lg bg-neutral-200 animate-pulse border shadow-md' />
      
      {/* Title Placeholder */}
      <div className='h-5 w-3/4 rounded-full bg-neutral-200 animate-pulse mt-3' />
    </div>
  )
}

const Loading = () => {
  return (
    <div className='h-full max-w-[912px] px-3 mx-auto flex flex-col'>
      {/* Matches the page header */}
      <div className='h-8 w-48 bg-neutral-200 animate-pulse rounded-md mt-4' />
      
      {/* Grid container matching your List.tsx layout */}
      <div className='pt-6 grid grid-cols-2 lg:grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-4'>
        {[...Array(6)].map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    </div>
  )
}

export default Loading
