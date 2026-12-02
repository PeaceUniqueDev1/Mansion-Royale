
import { useState } from 'react'
import './App.css'

const fallbackImage =
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85'

function photoUrl(image) {
  if (!image || typeof image !== 'string') return fallbackImage
  if (image.startsWith('http')) return image

  return `https://images.unsplash.com/${image}?auto=format&fit=crop&w=1000&q=85`
}

const services = [
  {
    id: 1,
    title: 'Luxury Curtains & Drapery',
    description: 'Beautiful curtains designed to bring softness, privacy and timeless elegance into your home.',
    details: [
      'Custom-made curtains designed to complement your windows and interior.',
      'Explore elegant fabrics including velvet, linen and sheer materials.',
      'Discover different curtain styles, colours and finishes.',
      'Layered curtains that combine privacy, light control and sophistication.',
    ],
    images: [
      'photo-1616486338812-3dadae4b4ace',
      'photo-1616486029423-aaa4789e8c9a',
      'photo-1600210492486-724fe5c67fb0',
      'photo-1618221195710-dd6b41faaea6',
      'photo-1600607687939-ce8a6c25118c',
      'photo-1600607687920-4e2a09cf159d',
    ],
  },
  {
    id: 2,
    title: 'Blinds & Window Styling',
    description: 'Stylish window solutions that balance beauty, privacy and everyday practicality.',
    details: [
      'Modern window blinds for homes and elegant interior spaces.',
      'Different styles and finishes to complement your décor.',
      'Window solutions that help manage sunlight and privacy.',
      'Guidance on choosing blinds that suit your windows and lifestyle.',
    ],
    images: [
      'photo-1600607687939-ce8a6c25118c',
      'photo-1600210492486-724fe5c67fb0',
      'photo-1618221195710-dd6b41faaea6',
      'photo-1600607687920-4e2a09cf159d',
      'photo-1616486029423-aaa4789e8c9a',
      'photo-1616486338812-3dadae4b4ace',
    ],
  },
  {
    id: 3,
    title: 'Interior Design & Styling',
    description: 'Thoughtfully styled spaces that reflect your personality and make everyday living beautiful.',
    details: [
      'Thoughtful room arrangements that make your space welcoming.',
      'Beautiful combinations of colours, furniture, fabrics and accessories.',
      'Living room and bedroom styling with a refined, timeless look.',
      'Design ideas that reflect your taste and personal style.',
    ],
    images: [
      'photo-1600210492486-724fe5c67fb0',
      'photo-1600607687939-ce8a6c25118c',
      'photo-1618221195710-dd6b41faaea6',
      'photo-1600607687920-4e2a09cf159d',
      'photo-1616486029423-aaa4789e8c9a',
      'photo-1616486338812-3dadae4b4ace',
    ],
  },
  {
    id: 4,
    title: 'Fabric Selection & Consultation',
    description: 'Discover beautiful fabric textures, colours and finishes to bring your interior vision to life.',
    details: [
      'Explore beautiful fabric textures, patterns and finishes.',
      'Compare velvet, linen, sheer and other curtain materials.',
      'Choose colours that complement your walls, furniture and flooring.',
      'Get guidance on selecting fabrics that suit your space and needs.',
    ],
    images: [
      'https://ik.imagekit.io/kashmirdecor/blog/blog4Image5.webp',
      'https://cotizar.rollermotion.com.ar/landing-cotizar/img/trad-telas.webp',
      'https://www.rhanfold.com/wp-content/uploads/2021/04/rhanfold-samples-1511-1-1-1091x800.jpg',
      'https://hugmoomcurtain.com/cdn/shop/articles/9022a705161ff42b7879d88f1fd6d0e8_ea64a98f-0a46-44b1-b019-405e66b8e460.png?v=1771916095&width=2496',
    ],
  },
  {
    id: 5,
    title: 'Measurement & Installation',
    description: 'Careful measurements and beautiful finishing touches for a neat and elegant result.',
    details: [
      'Careful window measurements for a well-fitted finish.',
      'Guidance on curtain lengths, widths and placement.',
      'Attention to curtain rails, tracks and finishing details.',
      'Installation arrangements for a neat and elegant result.',
    ],
    images: [
      'photo-1600607687939-ce8a6c25118c',
      'photo-1616486338812-3dadae4b4ace',
      'photo-1600210492486-724fe5c67fb0',
      'photo-1618221195710-dd6b41faaea6',
      'photo-1600607687920-4e2a09cf159d',
      'photo-1616486029423-aaa4789e8c9a',
    ],
  },
]

const collections = [
  { title: 'Luxury Curtains', image: 'photo-1616486338812-3dadae4b4ace' },
  { title: 'Living Room Décor', image: 'photo-1600210492486-724fe5c67fb0' },
  { title: 'Bedroom Décor', image: 'photo-1616594039964-ae9021a400a0' },
  { title: 'Window Styling', image: 'photo-1600607687939-ce8a6c25118c' },
]

function App() {
  const [selectedService, setSelectedService] = useState(null)

  function openService(service) {
    setSelectedService(service)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function closeService() {
    setSelectedService(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="website">
      <header className="site-header" id="home">
        <a href="#home" className="brand" onClick={closeService}>
          <span className="brand-name">MAISON ROYALE</span>
          <span className="brand-monogram">
            <span>M</span><span>R</span>
          </span>
          <small>LUXURY INTERIORS & DRAPERY</small>
        </a>

        <nav className="navbar">
          <a href="#home" onClick={closeService}>Home</a>
          <a href="#collections" onClick={closeService}>Collections</a>
          <a href="#services" onClick={closeService}>Our Services</a>
          <a href="#about" onClick={closeService}>About Us</a>
          <a href="#contact" onClick={closeService}>Contact</a>
        </nav>
      </header>

      {selectedService ? (
        <main className="service-gallery-page">
          <button className="back-button" onClick={closeService}>
            ← Back to Services
          </button>

          <div className="gallery-heading">
            <p className="eyebrow">MAISON ROYALE • OUR SERVICES</p>
            <h1>{selectedService.title}</h1>
            <p>{selectedService.description}</p>
          </div>

          <section className="service-details">
            <h2>Discover What We Offer</h2>
            {selectedService.details.map((detail, index) => (
              <p key={index}><span>✦</span> {detail}</p>
            ))}
          </section>

          <div className="gallery-section-heading">
            <p className="eyebrow">EXPLORE THE DETAILS</p>
            <h2>Our Design Inspiration</h2>
          </div>

          <div className="photo-gallery">
            {selectedService.images.map((image, index) => (
              <div className="gallery-image" key={`${image}-${index}`}>
                <img
                  src={photoUrl(image)}
                  alt={`${selectedService.title} inspiration ${index + 1}`}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.src = fallbackImage
                  }}
                />
              </div>
            ))}
          </div>

          <div className="gallery-enquiry" id="contact">
            <p className="eyebrow">LET'S CREATE SOMETHING BEAUTIFUL</p>
            <h2>Love What You See?</h2>
            <p>Let's create something beautiful for your home.</p>
            <a href="mailto:maisonroyale@example.com" className="main-button">
              Enquire About This Service
            </a>
          </div>
        </main>
      ) : (
        <>
          <section className="hero">
            <div className="hero-content">
              <p className="eyebrow">LUXURY INTERIORS • TIMELESS ELEGANCE</p>
              <h1>Beautiful Space for Better Living.</h1>
              <p>
                Crafting Elegance. Curating Comfort. Defining Home.
                Discover thoughtfully designed curtains and interiors
                that bring beauty and comfort into your everyday life.
              </p>
              <a href="#collections" className="main-button">
                Explore Our Collections
              </a>
            </div>
          </section>

          <section className="intro-section">
            <p className="eyebrow">WELCOME TO MAISON ROYALE</p>
            <h2>Where Every Detail Finds Its Elegance.</h2>
            <p>
              We believe luxury is found in thoughtful details,
              beautiful textures and the comfort of a space
              that truly feels like home.
            </p>
          </section>

          <section className="collections" id="collections">
            <p className="eyebrow">OUR WORLD OF ELEGANCE</p>
            <h2>A Touch of Luxury, A Feeling of Home.</h2>
            <p className="collection-intro">
              Explore thoughtfully curated designs that bring
              sophistication, warmth and timeless beauty into your home.
            </p>

            <div className="collection-grid">
              {collections.map((item) => (
                <article className="collection-card" key={item.title}>
                  <img
                    src={photoUrl(item.image)}
                    alt={item.title}
                    onError={(event) => {
                      event.currentTarget.src = fallbackImage
                    }}
                  />
                  <div className="collection-card-content">
                    <h3>{item.title}</h3>
                    <a href="#services">Explore More →</a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="about" id="about">
            <div className="about-image">
              <img
                src={photoUrl('photo-1600210492486-724fe5c67fb0')}
                alt="Elegant luxury interior"
                onError={(event) => {
                  event.currentTarget.src = fallbackImage
                }}
              />
            </div>
            <div className="about-content">
              <p className="eyebrow">ABOUT MAISON ROYALE</p>
              <h2>Thoughtful Interiors Built Around You.</h2>
              <p>
                At MAISON ROYALE, we believe every space should
                reflect the people who live in it. We combine
                beautiful fabrics, thoughtful details and timeless
                design to create interiors that feel elegant,
                comfortable and truly yours.
              </p>
              <a href="#services" className="main-button">
                Discover Our Approach
              </a>
            </div>
          </section>

          <section className="services" id="services">
            <p className="eyebrow">WHAT WE DO</p>
            <h2>OUR SERVICES</h2>
            <p className="section-intro">Thoughtful Interiors, Tailored to You.</p>

            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.id}>
                  <div className="service-cover">
                    <img
                      src={photoUrl(service.images?.[0])}
                      alt={service.title}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.src = fallbackImage
                      }}
                    />
                    <span className="service-number">
                      {String(service.id).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="service-card-content">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <button
                      className="see-more-button"
                      onClick={() => openService(service)}
                    >
                      See More →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="philosophy">
            <p className="eyebrow">OUR DESIGN PHILOSOPHY</p>
            <h2>Royal in Identity. Soft in Atmosphere.</h2>
            <p>
              Every home has its own story. We bring that story
              to life through comfort, beautiful textures,
              thoughtful styling and timeless elegance.
            </p>
          </section>

          <section className="contact" id="contact">
            <p className="eyebrow">LET'S CREATE SOMETHING BEAUTIFUL</p>
            <h2>Elevating Spaces, Enriching Everyday Living.</h2>
            <p>
              Ready to transform your space? Let's create something
              beautiful, comfortable and uniquely yours.
            </p>
            <a href="mailto:maisonroyale@example.com" className="main-button">
              Contact Us
            </a>
          </section>
        </>
      )}

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h2>MAISON ROYALE</h2>
            <div className="footer-monogram">M R</div>
            <p>Crafting Elegance. Curating Comfort. Defining Home.</p>
          </div>

          <div className="footer-links">
            <h3>Explore</h3>
            <a href="#home" onClick={closeService}>Home</a>
            <a href="#collections" onClick={closeService}>Collections</a>
            <a href="#services" onClick={closeService}>Our Services</a>
            <a href="#about" onClick={closeService}>About Us</a>
            <a href="#contact" onClick={closeService}>Contact</a>
          </div>

          <div className="footer-links">
            <h3>Our Promise</h3>
            <p>Thoughtful Design</p>
            <p>Timeless Elegance</p>
            <p>Quality & Comfort</p>
            <p>Personalised Styling</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} MAISON ROYALE. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
