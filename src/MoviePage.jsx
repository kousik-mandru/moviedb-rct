import { useState } from "react";
import { useLocation } from "react-router-dom"
import YouTube from 'react-youtube';


export let MoviePage=()=>{
    let[trailer,setTrailer]=useState("")
    let location = useLocation()
    const opts = {
      height: '390',
      width: '640',
      playerVars: {
        // https://developers.google.com/youtube/player_parameters
        autoplay: 1,
      },
    };

    let getTrailer=(id)=>{
        console.log(id)
        fetch(`http://api.themoviedb.org/3/movie/${id}/videos?api_key=46e9a957f313a93a214b7606e18934b8`)
        .then(res=>res.json())
        .then(res=>setTrailer(res.results[0].key))
    }


    return <div>
        <h1>{location.state.title || location.state.name}</h1>
        <p>{location.state.overview}</p>
        <img src={`https://image.tmdb.org/t/p/original${location.state.backdrop_path}`} alt="" style={{width:"500px"}}/>
        <br />4
        <button onClick={()=>getTrailer(location.state.id)}>Trailer</button>
        {trailer && <YouTube videoId={trailer} opts={opts}  />}
    </div>
}