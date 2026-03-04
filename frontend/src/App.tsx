import './App.css'

const bandNames = [
    {name: "Dire Straints", members: "Mark Knopfler, David Lopfler, John Illsley, Pick Withers", formed: 1997},
    {name: "R.E.M", members: "Muchael Stipe, Peter Buck, Mike Mills, Bill Berry", formed: 1980},
    {name: "Collective Soul", members: "Ed Roland, Dean Roland, David Neal, Ross Childress, Shane Evans", formed: 1992},
    {name: "Traffic", members: "Steve Wenwood, Jim Capaldi, Chris Wood, Dave Manson", formed: 1967}

  ]

function Welcome() {
  return <h1>Criminally Underrated Bands</h1>
}

function Band({name, members, formed}: {name: string; members: string; formed: number}) {

  return (
    <>
      <h2>{name}</h2>
      <h3>Original Members: {members}</h3>
      <h3>Formed: {formed}</h3>
    </>
  );
}

function BandList() {
  
  return (
    <>
      {
        bandNames.map((singleBand) => (
          <Band {...singleBand}/>
        ))
      }
    </>
  );
}

function App() {

  

  return (
    <>
      <Welcome/>
      <BandList/>
    </>
  )
}

export default App
