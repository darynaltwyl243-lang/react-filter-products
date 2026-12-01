import React from 'react'
import { ArrowRight } from 'lucide-react'

const Hero = ({t}) => {
  return (
    <section className='bg-cream px-6 py-14 border-b border-forest/10'>
      <div className='max-w-6xl mx-auto text-center'>
        <p className='uppercase text-copper tracking-wide mb-6'>{t.hero.subtitle}</p>
        <h2 className='capitalize text-forest font-semibold text-4xl mb-4'>{t.hero.title}.</h2>
        <p className='text-main/60 max-w-md mx-auto leading-7'>{t.hero.description}</p>

        <a href="#products" className='block bg-forest/90 text-cream rounded-full px-8 py-2 text-lg font-bold mt-6 cursor-pointer hover:bg-forest/100  transition-colors duration 300 flex mx-auto items-center justify-center gap-2 w-50 h-12'>
        {t.hero.button} 
        <ArrowRight size={20} />
        
        </a>


      </div>

    </section>
  )
}

export default Hero
