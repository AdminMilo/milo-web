import Head from 'next/head'
export default function Home(){
  return (
    <>
      <Head><title>MILO</title><meta name="description" content="Cartilla digital veterinaria" /></Head>
      <main style={{maxWidth:900, margin:'40px auto', padding:'0 16px', textAlign:'center'}}>
        <h1>Que tus recuerdos sean de amor.</h1>
        <p>Nosotros somos el respaldo.</p>
        <form action="https://forms.gle/" method="get" target="_blank">
          <button type="submit">Avísame del lanzamiento</button>
        </form>
      </main>
    </>
  )
}
