import ContactForm from '@/components/contact-form';

export default function ContactPage() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Contact Us</h2>
        <ContactForm />
      </div>
    </section>
  );
}