const Api_Key='http://api.themoviedb.org/3'
const BaseUrl='http://api.themoviedb.org/3'

export const getPopularMovies= async()=>{
    const response = await fetch(`${BaseUrl}/movies/popular?api_key=${Api_Key}`);
    const data = response.jason()
    return data.results 
}

export const searchMovies= async(query)=>{
    const response = await fetch(`${BaseUrl}search/movie?api_key=${Api_Key}&query=${encodeURIComponent(query)}`);
    const data = response.jason()
    return data.results
}