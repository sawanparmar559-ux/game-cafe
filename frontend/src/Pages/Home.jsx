import React from 'react'
import Hero from '../components/Hero'
import Footer from '../components/Footer'
import Tournament from '../components/Tournament'
import BookingModel from '../components/BookingModel'

function Home() {
  return (
    <div>
      <Hero />
      <Tournament />
      <BookingModel />

      <Footer />
    </div>
  )
}

export default Home