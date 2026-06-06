import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'

function Navbar() {
        let[languageName,setLanguageName]=useState("Hindi")
        let[search,setSearch]=useState("")
        let[q,setQ]=useState("all")
        let[language,setLanguage]=useState("hi")
        let[searchParames]=useSearchParams()
        let navigate=useNavigate()
        function postSearch(e){
            e.preventDefault()
            navigate(`/?q=${search}&language=${language}`)
            setSearch("")
        }
        useEffect(()=>{
            (()=>{
                setQ(searchParames?.get("q")??"all")
                setLanguage(searchParames?.get("language")??"hi")
            })()
        },[searchParames])
  return (
    <>
    <nav className="navbar navbar-expand-lg bg-secondary sticky-top">
  <div className="container-fluid">
    <Link className="navbar-brand text-light" to={`/?q=all&language=${language}`}>NewsApp</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active text-light" aria-current="page" to={`/?q=all&language=${language}`}>All</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-light" to={`/?q=politics&language=${language}`}>Politics</Link>
        </li> <li className="nav-item">
          <Link className="nav-link text-light" to={`/?q=education&language=${language}`}>Education</Link>
        </li> <li className="nav-item">
          <Link className="nav-link text-light" to={`/?q=crime&language=${language}`}>Crime</Link>
        </li> <li className="nav-item">
          <Link className="nav-link text-light" to={`/?q=entertainment&language=${language}`}>Entertainments</Link>
        </li> <li className="nav-item text-light">
          <Link className="nav-link text-light" to={`/?q=science&language=${language}`}>Science</Link>
        </li> <li className="nav-item">
          <Link className="nav-link text-light" to={`/?q=technology&language=${language}`}>Technology</Link>
        </li> <li className="nav-item">
          <Link className="nav-link text-light" to={`/?q=economics&language=${language}`}>Economics</Link>
        </li>
         
        <li className="nav-item dropdown">
          <Link className="nav-link dropdown-toggle text-light" to={`/?q=others&language=${language}`} role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Others
          </Link>
          <ul className="dropdown-menu">
            <li><Link className="dropdown-item " to={`/?q=sports&language=${language}`}>Sports</Link></li>
            <li><Link className="dropdown-item" to={`/?q=cricket&language=${language}`}>Cricket</Link></li>
            <li><Link className="dropdown-item" to={`/?q=soccer&language=${language}`}>Soccer</Link></li>
            <li><Link className="dropdown-item" to={`/?q=world&language=${language}`}>World</Link></li>
            <li><Link className="dropdown-item" to={`/?q=india&language=${language}`}>India</Link></li>
            <li><Link className="dropdown-item" to={`/?q=jokes&language=${language}`}>Jokes</Link></li>
            
          </ul>
        </li>
        <li className="nav-item dropdown">
          <Link className="nav-link dropdown-toggle text-light" to="/?q=others" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            {languageName}
          </Link>
          <ul className="dropdown-menu">
            <li><Link className="dropdown-item" to={`/?q=${q}&language=hi`} onClick={()=>setLanguageName("Hindi")}>Hindi</Link></li>
            <li><Link className="dropdown-item" to={`/?q=${q}&language=en`} onClick={()=>setLanguageName("English")}>English</Link></li>
            <li><Link className="dropdown-item" to={`/?q=${q}&language=es`} onClick={()=>setLanguageName("Spanish")}>Spanish</Link></li>
            <li><Link className="dropdown-item" to={`/?q=${q}&language=fr`} onClick={()=>setLanguageName("French")}>French</Link></li>
            <li><Link className="dropdown-item" to={`/?q=${q}&language=ja`} onClick={()=>setLanguageName("Japanese")}>Japanese</Link></li>
            <li><Link className="dropdown-item" to={`/?q=${q}&language=zh`} onClick={()=>setLanguageName("Chinese")}>Chinese</Link></li>
            
          </ul>
        </li>
      </ul>
      <form className="d-flex" role="search" onSubmit={postSearch}>
        <input className="form-control me-2" type="search" onChange={(e)=>setSearch(e.target.value)} value={search} placeholder="Search" aria-label="Search"/>
        <button className="btn btn-success" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
    </>
  )
}

export default Navbar