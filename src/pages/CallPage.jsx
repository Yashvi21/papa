import CallPapa from '../components/CallPapa'
import PageNav from '../components/PageNav'

export default function CallPage() {
  return (
    <>
      <div className="pt-24 min-h-[70vh] flex flex-col justify-center">
        <CallPapa />
      </div>
      <PageNav />
    </>
  )
}
