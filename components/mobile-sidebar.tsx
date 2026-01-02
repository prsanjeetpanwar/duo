import React from 'react'
import {Sheet , SheetContent , SheetTrigger} from "@/components/ui/sheet"
import { Menu } from 'lucide-react'
import { Sidebar } from './sidebar'

const MobileSidebar = () => {
  return (
    <Sheet>
      <SheetTrigger>
        <Menu className='text-white '/>
      </SheetTrigger> {/* Close Trigger here */}
      <SheetContent className='p-0 z-[100]' side='left'> {/* Content goes outside Trigger */}
        <Sidebar />
      </SheetContent>
    </Sheet>
  )
}


export default MobileSidebar
