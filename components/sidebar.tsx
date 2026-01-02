"use client"
import { cn } from "@/lib/utils"
import Image from "next/image"
import Link from "next/link"
import SidebarItem from "./sidebarItem"
import {ClerkLoading, ClerkLoaded, UserButton} from "@clerk/nextjs"
import { Loader } from "lucide-react"
 
type Props ={
    className?:string
}

export const Sidebar = ({ className }: Props) => {
     return (
        <div className={cn(`flex   h-full lg:w-[256px] lg:fixed left-0 top-0 px-4 border-r-2 flex-col  `,className)}>
            <Link href="/learn">
             <div className="flex items-center gap-x-3">
                   <Image 
                     src="/logo.png" 
                     alt="Lingo Logo" 
                     height={60} 
                     width={60} 
                     priority 
                   />
                   <h1 className="text-2xl font-extrabold text-green-600 tracking-wide">
                     Lingo
                   </h1>
                 </div>
            </Link>
            <div className="flex flex-col gap-y-10 mt-4 flex-1 ">
                <SidebarItem label="Learn" iconSrc="/learn.svg" href="/learn"/>
                 <SidebarItem label="leaderboard" iconSrc="/leaderboard.svg" href="/leaderboard"/>
                  <SidebarItem label="quests" iconSrc="/quests.svg" href="/quests"/>
                   <SidebarItem label="shop" iconSrc="/shop.svg" href="/shop"/>
            </div>
            <div className="h-4 mb-5">
              <ClerkLoading>
                <Loader className="h-5 w-5 text-muted-foreground animate-spin"/>
              
              </ClerkLoading>
                <ClerkLoaded>
                <UserButton afterSignOutUrl="/"/>
                </ClerkLoaded>
            </div>
        </div>
     ) 
}