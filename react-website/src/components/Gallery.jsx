import './Gallery.css'

const images = [
  { src: '/images/gallery/photo1.jpg', alt: 'Green hillside under a rainbow' },
  { src: '/images/gallery/photo5.jpg', alt: 'A night out with friends' },
  { src: '/images/gallery/photo3.jpg', alt: 'Snowy selfie in gear' },
  { src: '/images/gallery/photo2.jpg', alt: 'Working on laptops with a friend' },
  { src: '/images/gallery/photo.jpg', alt: 'Morning in a pine forest' },
  { src: '/images/gallery/photo6.jpg', alt: 'At a mountain lookout with snowy peaks behind' },
  { src: '/images/gallery/photo4.jpg', alt: 'Selfie with a friend' },
  { src: '/images/gallery/photo7.jpg', alt: 'Sunset on the beach' },
  { src: '/images/gallery/photo8.jpg', alt: 'Looking out over the landscape' },
]

const Gallery = () => (
  <div className="collage-grid">
    {images.map((image, index) => (
      <div key={image.src} className={`collage-cell cell-${index + 1}`}>
        <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
      </div>
    ))}
  </div>
)

export default Gallery
