import PhotoGallery from '../components/PhotoGallery'
import PageNav from '../components/PageNav'

export default function GalleryPage() {
  return (
    <>
      <div className="pt-24">
        <PhotoGallery />
      </div>
      <PageNav />
    </>
  )
}
