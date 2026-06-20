import HiddenFiles from '../components/HiddenFiles'
import PageNav from '../components/PageNav'

export default function MessagePage() {
  return (
    <>
      <div className="pt-24 min-h-[70vh] flex flex-col justify-center">
        <HiddenFiles />
      </div>
      <PageNav />
    </>
  )
}
