import logo from "./assets/logo-text.png";
function App() {


  return (
    <>
      <nav className="flex justify-between bg-red-100">
         <img src={logo} alt=""/>
          <ul className="flex gap-4 items-center">
              <li>Home</li>
              <li>Technologies</li>
              <li>Projects</li>
              <li>About</li>
              <li>Contact</li>
          </ul>
      </nav>
    </>
  )
}

export default App
