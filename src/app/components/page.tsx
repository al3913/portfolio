import ContactForm from '@/components/ContactForm';
import ButtonPlayground from '@/components/ButtonPlayground';
import Input from '@/components/Input';

export default function Components() {
  return (
    <div className="flex flex-col gap-10 mx-auto max-w-[425px] pt-8 px-4 md:max-w-[768px] md:pt-16 md:px-8">
      <div className="flex flex-col gap-4">
        <h2 className="text-headline text-neutral-100">Contact Form</h2>
        <ContactForm />
      </div>
      <div className="flex flex-col gap-4 items-start">
        <h2 className="text-headline text-neutral-100">Button</h2>
        <ButtonPlayground />
      </div>
      <div className="flex flex-col gap-4 items-start">
        <h2 className="text-headline text-neutral-100">Input</h2>
        <Input label="Input" placeholder="Input" size="sm" error="error" />
        <Input label="Input" placeholder="Input" size="md" />
        <Input label="Input" placeholder="Input" size="lg" />
      </div>
    </div>
  )
}
