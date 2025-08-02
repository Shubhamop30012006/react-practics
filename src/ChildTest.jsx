const ChildTest = (props) =>
{
return (
  <>
  <h1>the name is now : {props.name}</h1>

  <input type="text" onChange={(e) => props.setName(e.target.value)} />
  </>
)
}

export default ChildTest;
