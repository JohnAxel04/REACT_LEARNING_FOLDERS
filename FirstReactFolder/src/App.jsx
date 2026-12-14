import Card from "./Card"

function App() {
  

  return (
    <>
      <Card Name="Jin" Age={20} Sex="Male" Student={true} />
      <Card Name="Mario" Age={13} Sex="Male" Student={false} />
      <Card Name="Angelie" Age={17} Sex="Female" Student={true} />
      <Card/>
    </>

  )
}

export default App
