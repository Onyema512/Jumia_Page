import React, { useState }  from 'react';
import './Body.css'

const Body = () => {
    const [data, setData] = useState(0);
    const [images, setImages] = useState([
    "https://ng.jumia.is/cms/0-1-weekly-cps/0-2026/Awoof-of-the-month/0-3-March/712x384.jpg",
    "https://ng.jumia.is/cms/0-5-TechWeek/2026/Live-now/Artboard-1.gif",
    "https://ng.jumia.is/cms/0-5-TechWeek/2026/Brand-day/11-march-skyrun/712x384_1.png",
    "https://ng.jumia.is/cms/0-5-TechWeek/2026/CPR/explosion-day/Teasing/Artboard-1.jpg",
    "https://ng.jumia.is/cms/0-5-TechWeek/2026/Initiatives/Guessproduct-main/Live/Artboard-1-1.gif",
    ])

    const next = () => {
        setData(data + 1);
    }
    const previous = () => {
        if (data > 0) {
            setData (data - 1);
        } else {
            setData (0)
        }
    };
  return (
     <div className='main'>
      <article className='bg_image'>
        <img 
          src='https://ng.jumia.is/cms/0-5-TechWeek/2026/Brand-day/12-march-itel/BD_BG_TAKEOVER.jpg' 
          alt='Jumia Force'
        />
        <section className='overlay'>
          <div className='container left'>
            <p>Appliances</p>
            <p>Phone & Tablets</p>
            <p>Health & Beauty</p>
            <p>Home & Office</p>
            <p>Electronics</p>
            <p>Fashion</p>
            <p>Supermarket</p>
            <p>Computing</p>
            <p>Baby Products</p>
            <p>Gaming</p>
            <p>Musical Instruments</p>
            <p>Other categories</p>
          </div>
          <aside className='middle_Container'>
            <button className='arrow' onClick={previous}>◄</button>
            <div className='image_Wrapper'>
                <img src={images[data % images.length]} alt='Promo'/>
            </div>
            <button className='arrow' onClick={next}>►</button>
             </aside>
             <div className='right_Container'>
                <aside className='right_Top'>
                    <h3 className='call'>CALL TO ORDER</h3>
                    <p>09056724944, 07063909302</p>
                    <h4 className='sel'>Sell on Jumia</h4>
                    <h4>Send Your Packages</h4>
                    </aside>
                    <div className='jumia_Force'>
                        <img src='https://ng.jumia.is/cms/0-1-initiatives/jforce/2025/JFORCE-2.gif' alt='Jumia Force'/>
                    </div>
                
             </div>
        </section>

      </article>
    </div>
  )
}

export default Body
