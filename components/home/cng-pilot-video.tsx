"use client";
import { useRef, useState, useEffect } from "react";
import { Play } from "lucide-react";

export default function CngPilotVideo ( { src }: { src: string; } )
{
    const videoRef = useRef<HTMLVideoElement>( null );
    const [ isPlaying, setIsPlaying ] = useState( false );

    useEffect( () =>
    {
        const v = videoRef.current;
        if ( !v ) return;

        const updatePlayState = () => setIsPlaying( !v.paused );

        v.addEventListener( "play", updatePlayState );
        v.addEventListener( "pause", updatePlayState );

        return () =>
        {
            v.removeEventListener( "play", updatePlayState );
            v.removeEventListener( "pause", updatePlayState );
        };
    }, [] );

    const togglePlay = () =>
    {
        if ( !videoRef.current ) return;
        if ( videoRef.current.paused )
        {
            videoRef.current.play();
        } else
        {
            videoRef.current.pause();
        }
    };

    return (
        <div
            className="relative aspect-video rounded-2xl overflow-hidden shadow-lg bg-black group cursor-pointer"
            onClick={ togglePlay }
        >
            <video
                ref={ videoRef }
                src={ src }
                className="w-full h-full object-cover opacity-80 group-hover:opacity-90 transition-opacity"
                playsInline
                preload="metadata"
            />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div
                    className={ `w-14 h-14 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white transition-transform duration-300 ${ isPlaying ? "scale-0 opacity-0" : "scale-100 opacity-100"
                        }` }
                >
                    <Play className="w-6 h-6 fill-current ml-1" />
                </div>
            </div>
            {/* Label */ }
            <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur text-white text-[10px] px-3 py-1 rounded-full pointer-events-none">
                ویدیو پایلوت جایگاه
            </div>
        </div>
    );
}