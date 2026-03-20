import { PublicBookingPage } from '@/components/booking/public-booking-page'

export default async function BookPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ step?: string; bookingId?: string }>
}) {
  const { slug } = await params
  const { step, bookingId } = await searchParams

  return (
    <PublicBookingPage
      slug={slug}
      initialStep={step === 'success' ? 'success' : undefined}
      successBookingId={bookingId}
    />
  )
}
