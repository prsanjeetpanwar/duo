import { Button } from "@/components/ui/button"
import Image from "next/image"
export const Footer=()=>{
    return (
        <div className="hidden lg:block  h-20  w-72  border-t-2  p-2 border-slate-200">
            <div className="max-w-screen-lg mx-auto flex items-center justify-evenly h-full">
                <Button size="lg" variant="ghost" className="w-full">
                    <Image src="in.svg" alt="new" width={40} height={32}
                    className="rounded-md"
                    />
                    Indian
                </Button>
                  <Button size="lg" variant="ghost" className="w-full">
                    <Image src="aus.svg" alt="new" width={40} height={32}
                    className="rounded-md"
                    />
                    Australian
                </Button>
                   <Button size="lg" variant="ghost" className="w-full">
                    <Image src="DE - Germany.svg" alt="new" width={40} height={32}
                    className="rounded-md"
                    />
                   German
                </Button>
                  <Button size="lg" variant="ghost" className="w-full">
                    <Image src="np.svg" alt="new" width={40} height={32}
                    className="rounded-md"
                    />
                   Nepali
                </Button>
                  <Button size="lg" variant="ghost" className="w-full">
                    <Image src="iran.svg" alt="new" width={40} height={32}
                    className="rounded-md"
                    />
                   Iranian
                </Button>
            
                
                

            </div>
        </div>
    )
}