import { useEffect, useState } from "react"
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Card from 'react-bootstrap/Card';

import { Navbar2 } from "../Navbar2"
import { MCarousel } from "../MCarousel"
import { useNavigate,Link } from "react-router-dom";


export let GetMovies=()=>{

    let[movies,setMovie]=useState([])
    let[searchMovie,setSearchMovie]=useState([])
    let [search,setSearch]=useState("")

    useEffect(()=>{
      fetch("https://api.themoviedb.org/3/trending/all/day?&api_key=46e9a957f313a93a214b7606e18934b8&language=en-US")
        .then(res=>res.json()).then(res=>setMovie(res.results))
    },[])

    function getMovies()
    {
      fetch(`https://api.themoviedb.org/3/search/movie?query=${search}&api_key=46e9a957f313a93a214b7606e18934b8`)
      .then(res=>res.json()).then(data=>setSearchMovie(data.results))
    }

    let navigate=useNavigate();

    console.log(searchMovie)
    return(
      <div>
        <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid>
        <Navbar.Brand href="#">Navbar scroll</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Nav.Link href="#action1">Home</Nav.Link>
            <Nav.Link href="#action2">Link</Nav.Link>
            <NavDropdown title="Link" id="navbarScrollingDropdown">
              <NavDropdown.Item href="#action3">Action</NavDropdown.Item>
              <NavDropdown.Item href="#action4">
                Another action
              </NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action5">
                Something else here
              </NavDropdown.Item>
            </NavDropdown>
            <Nav.Link href="#" disabled>
              Link
            </Nav.Link>
          </Nav>
          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
              onChange={(e)=>setSearch(e.target.value)}
            />
            <Nav.Link href="#cardsConti" >
             <Button variant="outline-success" onClick={getMovies}>Search</Button>
            </Nav.Link>
            
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
        <MCarousel value={movies}/>

        <div  id="cardsConti" className="d-flex flex-wrap gap-3">
          {
          searchMovie.map(res=>{
            return     <Card style={{ width: '18rem' }} key={res.id} >
      <Card.Img variant="top" src={`https://image.tmdb.org/t/p/original${res.backdrop_path}`} />
      <Card.Body>
        <Card.Title>{res.title}</Card.Title>
        <Card.Text>
          {res.overview}
        </Card.Text>
         <Button variant="primary" onClick={()=>navigate("/movie",{state:res})} >More Details</Button>
      </Card.Body>
    </Card>
    
            
          })
        }
        </div>

      </div>
    )

}