"use client"

import useYouTubePlyer from "@/hooks/useYouTubePlyer"
import { useSearchParams } from "next/navigation"


export default  function WatchPage (){
    const seachParams = useSearchParams()
    const {v: video_id} = Object.fromEntries(seachParams)
    useYouTubePlyer(video_id)
    console.log(seachParams)
    const url = `https://www.youtube.com/embed/${video_id}`
    return <>
    <h1>Watch this</h1>
    </>
}