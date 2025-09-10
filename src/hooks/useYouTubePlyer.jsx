"use client"
import { useEffect } from "react";

const useYouTubePlyer = (videoId) => {
    // load the youtybe api script
    // embed youtube video plyer
    // track changes to video
    useEffect(() => {
        // 2. This code loads the Iframe plyer API code asyncchronously
        var tag = document.createElement('script');

        tag.src = "https://www.youtube.com/iframe_api"
        var firstScriptTag =document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

        window.onYouTubeIframeAPIReady = () => {
            console.log("youtube is rolling")
            const videoOptions = {
                height: '390',
                width: '640',
                videoId: videoId,
                playerVars: {
                    'playsinline': 1
                },
                events: {
                    'onReady': onplayerReady,
                    'onStateChange': onplayerStateChange
                }
            }
        }

    }, [videoId])

    return ""
}

export default useYouTubePlyer;