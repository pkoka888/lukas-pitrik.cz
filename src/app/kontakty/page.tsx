'use client';

import { useState } from 'react';

const KontaktyPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Jméno je povinné';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email je povinný';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Zadejte platný email';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Zpráva je povinná';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Using local API route for form submission
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error(data.error || 'Failed to send message');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <h1 className="text-5xl font-bold text-accent mb-8 font-serif text-center">Kontakty</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-gray-800 p-8 rounded-lg">
          <h2 className="text-3xl font-bold mb-4 font-serif">Kontaktní údaje</h2>
          <p className="text-lg mb-2"><strong>Adresa:</strong> Jugoslávská 2535, 4105 01 Teplice</p>
          <p className="text-lg mb-2"><strong>Telefon:</strong> +420 775 336 651</p>
          <p className="text-lg mb-2"><strong>Email:</strong> pitrik.lukas90@gmail.com</p>
          <p className="text-lg"><strong>Pracovní doba:</strong> Po-Pá 8:00-16:00</p>
        </div>
        <div className="bg-gray-800 p-8 rounded-lg">
          <h2 className="text-3xl font-bold mb-4 font-serif">Napište nám</h2>

          {submitStatus === 'success' && (
            <div className="mb-4 p-3 bg-green-800 text-green-100 rounded">
              ✅ Zpráva byla úspěšně odeslána! Brzy vás budeme kontaktovat.
            </div>
          )}

          {submitStatus === 'error' && (
            <div className="mb-4 p-3 bg-red-800 text-red-100 rounded">
              ❌ Nastala chyba při odesílání zprávy. Zkuste to prosím znovu nebo nás kontaktujte telefonicky.
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="name" className="block mb-2">Jméno *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className={`w-full p-2 rounded bg-gray-700 border focus:outline-none focus:border-accent ${
                  errors.name ? 'border-red-500' : 'border-gray-600'
                }`}
                disabled={isSubmitting}
              />
              {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
            </div>

            <div className="mb-4">
              <label htmlFor="email" className="block mb-2">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full p-2 rounded bg-gray-700 border focus:outline-none focus:border-accent ${
                  errors.email ? 'border-red-500' : 'border-gray-600'
                }`}
                disabled={isSubmitting}
              />
              {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
            </div>

            <div className="mb-4">
              <label htmlFor="message" className="block mb-2">Zpráva *</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleInputChange}
                className={`w-full p-2 rounded bg-gray-700 border focus:outline-none focus:border-accent ${
                  errors.message ? 'border-red-500' : 'border-gray-600'
                }`}
                disabled={isSubmitting}
              />
              {errors.message && <p className="text-red-400 text-sm mt-1">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`font-bold py-2 px-4 rounded transition-colors ${
                isSubmitting
                  ? 'bg-gray-600 cursor-not-allowed'
                  : 'bg-accent text-background hover:bg-yellow-600'
              }`}
            >
              {isSubmitting ? 'Odesílám...' : 'Odeslat'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default KontaktyPage;
