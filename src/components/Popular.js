import one from "../assets/images/c1.jpg"
import two from "../assets/images/c2.jpg"
import three from "../assets/images/c3.jpg"
import four from "../assets/images/c4.jpg"



function Popular()
{
    return(
        <div className="popular">
        <h1 className="popular__title">Most Popular</h1>
        <p className="popular__subtitle">Pick the best fit</p>
        <div className="popular__container">
             <div className="course-card">
                <img src={one} alt="one"></img>
                <h3>2026 Python Data Visualisation Masterclass</h3>
                <p>col steele</p>
                <p>4.9⭐⭐⭐⭐</p>
                <p>499 <del>1999</del></p>
            </div>

            <div class="course-card">
                <img src={four} alt="four"></img>
                <h3>Master UI/UX Design with Figma</h3>
                <p>col steele</p>
                <p>4.0 ⭐⭐⭐</p>
                <p>699 <del>1999</del></p>
            </div>
             
            <div class="course-card">
                <img src={two} alt="two"></img>
                <h3>Basic to Advanced Programming with EMC</h3>
                <p>col steele</p>
                <p>4.0 ⭐⭐⭐</p>
                <p>599 <del>1999</del></p>
            </div>

            <div class="course-card">
                <img src={three} alt="three"></img>
                <h3>2026 Web Development Bootcamp 2026</h3>
                <p>col steele</p>
                <p>4.5 ⭐⭐⭐⭐</p>
                <p>799 <del>1999</del></p>
            </div>

            <div class="course-card">
                <img src={one} alt="one"></img>
                <h3>2026 Python Data Visualisation Masterclass</h3>
                <p>col steele</p>
                <p>4.9⭐⭐⭐⭐</p>
                <p>499 <del>1999</del></p>
            </div>

            <div class="course-card">
                <img src={four} alt="four"></img>
                <h3>Master UI/UX Design with Figma</h3>
                <p>col steele</p>
                <p>4.0 ⭐⭐⭐</p>
                <p>699 <del>1999</del></p>
            </div>
             
            <div class="course-card">
                <img src={two} alt="two"></img>
                <h3>Basic to Advanced Programming with EMC</h3>
                <p>col steele</p>
                <p>4.0 ⭐⭐⭐</p>
                <p>599 <del>1999</del></p>
            </div>

            <div class="course-card">
                <img src={three} alt="three"></img>
                <h3>2026 Web Development Bootcamp 2026</h3>
                <p>col steele</p>
                <p>4.5 ⭐⭐⭐⭐</p>
                <p>799 <del>1999</del></p>
            </div>

        </div>
    </div>
    )
}
export default Popular