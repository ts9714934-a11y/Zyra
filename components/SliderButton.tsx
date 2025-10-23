import React, { useState, useRef } from 'react';
import ChevronRightIcon from './icons/ChevronRightIcon';

interface SliderButtonProps {
    onSlideSuccess: () => void;
    text: string;
    disabled?: boolean;
}

const SliderButton: React.FC<SliderButtonProps> = ({ onSlideSuccess, text, disabled = false }) => {
    const [sliderPosition, setSliderPosition] = useState(0);
    const [isSliding, setIsSliding] = useState(false);
    const sliderRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleInteractionStart = (clientX: number) => {
        if (disabled) return;
        setIsSliding(true);
    };

    const handleInteractionMove = (clientX: number) => {
        if (!isSliding || disabled || !containerRef.current) return;
        
        const containerRect = containerRef.current.getBoundingClientRect();
        const maxPosition = containerRect.width - (sliderRef.current?.offsetWidth || 0);
        
        let newPosition = clientX - containerRect.left - (sliderRef.current?.offsetWidth || 0) / 2;
        newPosition = Math.max(0, Math.min(newPosition, maxPosition));
        
        setSliderPosition(newPosition);

        if (newPosition >= maxPosition - 5) {
            onSlideSuccess();
            setIsSliding(false);
            setSliderPosition(0);
        }
    };

    const handleInteractionEnd = () => {
        if (!isSliding) return;
        setIsSliding(false);
        // Snap back if not completed
        if (containerRef.current && sliderRef.current) {
            const maxPosition = containerRef.current.offsetWidth - sliderRef.current.offsetWidth;
            if (sliderPosition < maxPosition - 5) {
                setSliderPosition(0);
            }
        }
    };

    return (
        <div
            ref={containerRef}
            className={`relative w-full h-14 rounded-full select-none overflow-hidden flex items-center justify-center ${disabled ? 'bg-gray-300 cursor-not-allowed' : 'bg-yellow-400'}`}
            onMouseMove={(e) => handleInteractionMove(e.clientX)}
            onMouseUp={handleInteractionEnd}
            onMouseLeave={handleInteractionEnd}
            onTouchMove={(e) => handleInteractionMove(e.touches[0].clientX)}
            onTouchEnd={handleInteractionEnd}
        >
            <span
                className={`font-semibold text-center transition-opacity duration-300 whitespace-nowrap ${isSliding ? 'opacity-0' : 'opacity-100'} ${disabled ? 'text-gray-500' : 'text-black'}`}
            >
                {text}
            </span>
            <div
                ref={sliderRef}
                className={`absolute top-1/2 left-1 w-12 h-12 rounded-full flex items-center justify-center cursor-pointer transition-transform duration-100 ${disabled ? 'bg-gray-400' : 'bg-black'}`}
                style={{ transform: `translateX(${sliderPosition}px) translateY(-50%)` }}
                onMouseDown={(e) => handleInteractionStart(e.clientX)}
                onTouchStart={(e) => handleInteractionStart(e.touches[0].clientX)}
            >
                <ChevronRightIcon className="w-6 h-6 text-yellow-400" />
            </div>
        </div>
    );
};

export default SliderButton;