import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import Image from 'next/image';

type Props = {
    title: string;
    id: number;
    imageSrc: string;
    onClick: (id: number) => void;
    disabled?: boolean;
    active?: boolean;
}

const Card = ({ title, id, imageSrc, onClick, disabled, active }: Props) => {
    return (
        <div 
            onClick={() => !disabled && onClick(id)} 
            role="button"
            tabIndex={disabled ? -1 : 0}
            className={cn(
                // Base: Layout & Border
                "relative h-full border-2 rounded-xl border-b-[6px] flex items-center justify-between p-4 transition-all duration-200 select-none",
                "min-h-[217px] lg:min-h-[90px] min-w-[200px]",
                
                // Interactive States
                "hover:bg-slate-100/50 active:border-b-2 active:translate-y-[2px]",
                
                // Conditional Styling
                active 
                    ? "border-green-500 bg-green-50/30" 
                    : "border-slate-200 hover:border-slate-300",
                disabled && "pointer-events-none opacity-50 grayscale",
                
                // Cursor
                disabled ? "cursor-default" : "cursor-pointer"
            )}
        >
            <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-start w-full h-full lg:gap-x-6">
                {/* Improved Checkmark: Smaller and cleaner */}
                {active && (
                    <div className="absolute top-2 right-2 rounded-full bg-green-500 flex items-center justify-center p-1 shadow-sm ring-2 ring-white z-10">
                        <Check className="text-white stroke-[4px] h-3 w-3" />
                    </div>
                )}
                
                {/* Image Container: Added subtle scale effect on hover */}
                <div className="relative group-hover:scale-105 transition-transform duration-200">
                    <Image 
                        src={imageSrc} 
                        alt={title} 
                        height={80} 
                        width={100} 
                        className="rounded-lg drop-shadow-sm border border-slate-200 object-cover mb-4 lg:mb-0"
                    />
                </div>
                
                {/* Typography: Better tracking and color depth */}
                <p className={cn(
                    "text-slate-800 text-center lg:text-left font-extrabold tracking-wide uppercase text-sm",
                    active && "text-green-600"
                )}>
                    {title}
                </p>
            </div>
        </div>
    )
}

export default Card;
