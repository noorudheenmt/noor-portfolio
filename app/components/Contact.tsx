"use client";

export default function Contact() {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    await fetch(
      "https://script.google.com/macros/s/AKfycbwMA4kr-p7QjcT-4IhHm_CIBYcbtYzcREb5D2mwNgiA4hPe_UQv1sWbvKPXASwyaaMpRQ/exec",
      {
        method: "POST",
        body: formData,
      }
    );

    alert("Form submitted successfully");
    form.reset();
  };

  return (
    <section className="contact section" id="contact">
      <h2 className="section-title">Contact</h2>

      <div className="contact__container bd-grid">
        <form className="contact__form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="Name"
            placeholder="Name"
            className="contact__input"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="contact__input"
          />
          <textarea
            name="message"
            rows={10}
            className="contact__input"
          ></textarea>

          <input
            type="submit"
            value="SUBMIT"
            className="contact__button button"
          />
        </form>
      </div>
    </section>
  );
}
