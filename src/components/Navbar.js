import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { faCartShopping } from '@fortawesome/free-solid-svg-icons'
import { faUser } from '@fortawesome/free-solid-svg-icons'
import { faBell } from '@fortawesome/free-solid-svg-icons'
import { faBars } from '@fortawesome/free-solid-svg-icons'

function Navbar()
{
    return(
    <div className="navbar">
           <div className="navbar__s1">
            <h1 className="navbar__s1__title">Udemy</h1>
           </div>
         <div className="navbar__s2">
            <FontAwesomeIcon icon={faMagnifyingGlass} />
            <input placeholder="Search anything here. Tech, Business, Arts.."/>
         </div>
        <div className="navbar__s3">
            <p>Courses</p>
        
            <div className="mylearning">
                <p>My Learning</p>
                <div className="mylearning__popup">
                <p>You did not purchase anything yet</p>
          </div>
      </div>
            <FontAwesomeIcon icon={faCartShopping} />    
            <FontAwesomeIcon icon={faBell}/>      
            <FontAwesomeIcon icon={faUser} />
        </div>
        <div className="navbar__s4">
            <FontAwesomeIcon icon={faBars} />
        </div>



    </div>
    )
}
export default Navbar