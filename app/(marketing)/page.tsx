'use client';

import { Button } from '@/components/ui/button';
import { ClerkLoaded, ClerkLoading, SignedIn, SignedOut, SignInButton, SignUpButton } from '@clerk/nextjs';
import { Loader } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import Flag from 'react-flagpack'

const Home = () => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-green-50 via-emerald-50 to-teal-50">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative max-w-[1200px] mx-auto flex-1 w-full flex flex-col lg:flex-row items-center justify-center p-8 gap-12 py-20">
        {/* Container for the Hero Image with animation */}
        <div className="relative w-[280px] h-[280px] lg:w-[480px] lg:h-[480px] mb-8 lg:mb-0 transform hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-emerald-400 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
          <Image src="/hero2.png" fill alt="Hero" className="relative z-10 drop-shadow-2xl" />
        </div>

        {/* Text Content with enhanced styling */}
        <div className="flex flex-col items-center lg:items-start gap-8 text-center lg:text-left max-w-[600px]">
          <h1 className="text-5xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 leading-tight tracking-tight">
            Learn, practice, and master new languages with Lingo.
          </h1>
          
          <p className="text-lg lg:text-xl text-gray-700 font-medium max-w-[500px]">
            Your journey to fluency starts here. Join millions learning languages the fun way.
          </p>
 <Image src="iran.svg" alt='new' width={20} height={20}/>
          <ClerkLoading>
            <Loader className="h-8 w-8 text-emerald-600 animate-spin" />
          </ClerkLoading>

          <ClerkLoaded>
            <SignedOut>
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <SignUpButton mode="modal">
                  <Button 
                    size="lg" 
                    className="w-full sm:w-auto bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                  >
                    Get Started
                  </Button>
                </SignUpButton>
                
                <SignInButton mode="modal">
                  <Button 
                    size="lg" 
                    variant="outline"
                    className="w-full sm:w-auto border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50 font-bold px-8 py-6 text-lg rounded-xl shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
                  >
                    I already have an account
                  </Button>
                </SignInButton>
              </div>
            </SignedOut>

            <SignedIn>
              <Button 
                size="lg" 
                asChild
                className="w-full sm:w-auto bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
              >
                <Link href="/learn">Continue Learning</Link>
              </Button>
            </SignedIn>
          </ClerkLoaded>
        </div>
      </div>
    </div>
  );
};

export default Home;