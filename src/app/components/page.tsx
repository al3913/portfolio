import ContactForm from '@/components/ContactForm';
import ButtonPlayground from '@/components/ButtonPlayground';
import InputPlayground from '@/components/InputPlayground';
import TextareaPlayground from '@/components/TextareaPlayground';

export default function Components() {
  return (
    <div className="flex flex-col gap-10 mx-auto max-w-[425px] pt-8 px-4 md:max-w-[768px] md:pt-16 md:px-8">
      <div className="flex flex-col gap-4 items-start">
        <h2 className="type-headline text-neutral-100">Button</h2>
        <ButtonPlayground />
      </div>
      <div className="flex flex-col gap-4 items-start">
        <h2 className="type-headline text-neutral-100">Input</h2>
        <InputPlayground />
      </div>
      <div className="flex flex-col gap-4 items-start">
        <h2 className="type-headline text-neutral-100">Textarea</h2>
        <TextareaPlayground />
      </div>
      <div className="flex flex-col gap-4">
        <h2 className="type-headline text-neutral-100">Contact Form</h2>
        <ContactForm />
      </div>
    </div>
  )
}
