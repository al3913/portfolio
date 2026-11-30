import ContactForm from '@/components/ContactForm'
import ActionContactForm from '@/components/ActionContactForm'

export default function Components() {
  return (
    <div className="mx-auto max-w-[425px] pt-8 px-4 md:max-w-[768px] md:pt-16 md:px-8">
      <ContactForm />
      <ActionContactForm />
    </div>
  )
}
