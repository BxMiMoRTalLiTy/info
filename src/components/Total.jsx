const Total = ({parts}) => {
  //console.log(props);
  const total = (parts ?? []).reduce((sum, p) => sum + (p.exercises ?? 0), 0);
  return(
    <p><b>Total of <i>{total}</i> exercises</b></p>
  )
}

export default Total