import Part from "./Part"

const Content = ({parts}) => {
  if(!parts || parts.length === 0) return null;
  
  return(
    <div>
      {parts.map(p => {
        return(
        <Part
          key = {p.id}
          part = {p.name}
          exercises={p.exercises}
        />)
      })}
    </div>
  )
}

export default Content