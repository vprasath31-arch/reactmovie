import MovieCard from "../MovieCard";
import { useState } from "react";
import '../../css/Home.css'

function Home(){
    const movies=[{id:'1',title:'asdasf',releasedate:'2001'},{id:'5',title:'sfwet',releasedate:'124'}
        ,{id:'4',title:'grreg',releasedate:'20'}
    ]
    const Handlesearch= ()=>{alert(searchQuery)}

    const[searchQuery,setSearchQuery]= useState('')

    return(
        <> 
        <form onSubmit={Handlesearch} >
            <input type='text' 
            placeholder='type here' 
            value={searchQuery}
            onChange={(e)=>setSearchQuery(e.target.value)}
            />
            <button type="submit">search</button>
        </form>
        
        
        
        <div>
            {movies.map(movie=>(
                
                <MovieCard movie={movie} key={movie.id}/>
            ))}



        </div></>
       



    )




}
export default Home