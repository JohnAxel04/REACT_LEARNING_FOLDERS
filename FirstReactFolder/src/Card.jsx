import mainPic from "./assets/hero.png"

function Card({
    Name = "Guest",
    Age = 0,
    Sex = "Unknown",
    Student = false
}){
    return(
        <div className="mainCard">
            <img className="mainImg" src={mainPic} alt="Card Image" />
            <h2 className="mainTitle">{Name}</h2>
            <p className="mainP">I want to learn React to create more better website</p>
            <div className="Identity">
                <p>Age: {Age}</p>
                <p>Sex: {Sex}</p>
                <p>Student: {Student ? "Yes" : "No"}</p>
            </div>
        </div>
    );
}

export default Card