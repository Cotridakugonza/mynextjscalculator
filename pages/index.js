// pages/index.js
import Head from 'next/head'
import Calculator from '../components/Calculator'

export default function Home() {
  return (
    <>
      <Head>
        <title>Pink & Blue Calculator</title>
      </Head>

      <main className="page-wrap">
        <h1 className="title">Pink & Blue Calculator</h1>
        <Calculator />
      </main>
    </>
  )
}
