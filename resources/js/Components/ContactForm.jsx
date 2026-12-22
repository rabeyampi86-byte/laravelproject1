import { useForm } from '@inertiajs/react';

export default function ContactForm() {
  const { data, setData, post, processing, errors, reset } = useForm({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  function submit(event) {
    event.preventDefault();

    post('/contact', {
      onSuccess: (page) => {
        const message = page.props.flash?.success || 'Thank you. Your message has been received.';
        alert(message);
        reset();
      },
    });
  }

  return (
    <form id="contact_form" onSubmit={submit}>
      <div className="row g-3">
        <div className="col-md-6">
          <label htmlFor="contact-name" className="form-label fw-bold">Full Name</label>
          <input
            id="contact-name"
            className="form-control form-control-lg"
            value={data.name}
            onChange={(event) => setData('name', event.target.value)}
            placeholder="Enter your full name"
            autoComplete="name"
            required
          />
          {errors.name && <small className="text-danger">{errors.name}</small>}
        </div>

        <div className="col-md-6">
          <label htmlFor="contact-email" className="form-label fw-bold">Email Address</label>
          <input
            id="contact-email"
            type="email"
            className="form-control form-control-lg"
            value={data.email}
            onChange={(event) => setData('email', event.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
          {errors.email && <small className="text-danger">{errors.email}</small>}
        </div>

        <div className="col-md-12">
          <label htmlFor="contact-phone" className="form-label fw-bold">Phone Number</label>
          <input
            id="contact-phone"
            type="tel"
            className="form-control form-control-lg"
            value={data.phone}
            onChange={(event) => setData('phone', event.target.value)}
            placeholder="Your phone number"
            autoComplete="tel"
            required
          />
          {errors.phone && <small className="text-danger">{errors.phone}</small>}
        </div>

        <div className="col-md-12">
          <label htmlFor="contact-message" className="form-label fw-bold">How can we help?</label>
          <textarea
            id="contact-message"
            rows="6"
            className="form-control"
            value={data.message}
            onChange={(event) => setData('message', event.target.value)}
            placeholder="Tell us about your question or request"
            required
          />
          {errors.message && <small className="text-danger">{errors.message}</small>}
        </div>

        <div className="col-md-12">
          <button type="submit" className="btn-main w-100" disabled={processing}>
            <span>{processing ? 'Sending...' : 'Send Message'}</span>
          </button>
        </div>
      </div>
    </form>
  );
}
