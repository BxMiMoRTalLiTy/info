import Total from "./Total";
import Content from "./Content";
import Header from "./Header";

const Course = ({course}) => {
    
    return(
        <div style = {{marginBottom: 16}}>
            <Header course = {course}/>
            <Content parts = {course.parts}/>
            <Total  parts = {course.parts}/>
        </div>
    )
}

export default Course