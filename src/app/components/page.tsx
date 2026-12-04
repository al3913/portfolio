import ContactForm from '@/components/ContactForm'
import Button from '@/components/Button'

export default function Components() {
  return (
    <div className="flex flex-col gap-10 mx-auto max-w-[425px] pt-8 px-4 md:max-w-[768px] md:pt-16 md:px-8">
      <div className="flex flex-col gap-4">
        <h2 className="text-headline text-neutral-100">Contact Form</h2>
        <ContactForm />
      </div>
      <div className="flex flex-col gap-4 items-start">
        <h2 className="text-headline text-neutral-100">Button</h2>
        <input type="checkbox"> Loading </input>
        <div className="flex gap-3">
          <Button> Button </Button>
          <Button variant="secondary"> Button </Button>
          <Button variant="ghost"> Button </Button>
          <Button variant="danger"> Button </Button>
        </div>
      </div>
    </div>
  )
}
