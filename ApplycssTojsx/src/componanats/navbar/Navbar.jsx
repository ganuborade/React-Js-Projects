
import Logo from './Logo'
import NavigationUi from './NavigationUi'
import Profile from './profile'
import './navbar.css'

const Navbar = () => {
  return (
  
      <nav>

        <article>
         <Logo/>
         
        </article>
        <article>
           <NavigationUi/>
         
        </article>
        <article>
           <Profile/>
         
        </article>
      </nav>
    
  )
}

export default Navbar
