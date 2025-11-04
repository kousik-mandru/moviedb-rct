import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from 'react-responsive-carousel';
import { useEffect } from "react";
export let MCarousel=({value})=>{
    console.log(value)
    return(
        <Carousel>
                {
                    value.map((res=>{
                        return <div key={res.id}>
                    <img src={`https://image.tmdb.org/t/p/original${res.backdrop_path}`} />
                    <p className="legend">{res.overview}</p>
                </div>
}))
                }
        </Carousel>
        
    )
}