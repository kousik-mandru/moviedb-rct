import {BrowserRouter,Route,Routes} from "react-router-dom"
import 'bootstrap/dist/css/bootstrap.min.css';
import { GetMovies } from "./pages/GetMovies"
import { MoviePage } from "./MoviePage";
let App=()=>{

  return(
    <BrowserRouter>
  <Routes>
    <Route path="/" element={<GetMovies/>}/>
    <Route path="/movie" element={<MoviePage/>}/>
  </Routes>
  </BrowserRouter>
  )

}
export default App