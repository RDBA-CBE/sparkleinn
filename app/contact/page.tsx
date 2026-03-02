'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function ContactPage() {
  const [success, setSuccess] = useState<boolean | null>(null);

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    // Get values
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');

    // Clear original fields
    formData.delete('name');
    formData.delete('email');
    formData.delete('message');

    // Append a single message with your custom format
    formData.append(
      'message',
      `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
    );

    // Required for raw template
    formData.set('_template', 'raw');

    // Optional: subject and reply-to
    formData.set('_subject', 'SparkleINN');
    formData.set('_replyto', 'rdba.developer@gmail.com');

    try {
      const response = await fetch(
        'https://formsubmit.co/rdba.developer@gmail.com',
        {
          method: 'POST',
          body: formData,
        }
      );

      if (response.ok) {
        setSuccess(true);
        form.reset();
      } else {
        setSuccess(false);
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSuccess(false);
    }
  };

  return (
    <main>
      <Header />

      <section className='w-full mt-12pb-6 sm:pt-14 sm:pb-8 md:pt-16 md:pb-10 lg:pt-8 lg:pb-12'>
        {/* Decorative blur */}
        {/* <div className="absolute -top-24 -right-24 w-96 h-96 bg-gold-500/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl"></div> */}
        <div className='text-center mb-16'>
          <h1 className='font-bold text-center mb-6'>Contact Us</h1>
        </div>
        <div className='relative bg-white'>
          {/* Heading */}

          <div className='grid grid-cols-1 py-20 mx-auto px-4 max-w-7xl lg:grid-cols-2 gap-16 items-stretch'>
            {/* LEFT INFO */}
            <motion.div
              initial={{ opacity: 0, x: -70 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className='relative bg-[#faf9f5]/80 backdrop-blur rounded-2xl p-10 shadow-xl border border-gray-100'
            >
              <div className='absolute left-0 top-10 bottom-10 w-1 bg-gold-600 rounded-full'></div>

              <motion.h3
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className='font-bold mb-6'
              >
                We’d love to hear from you.
              </motion.h3>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                viewport={{ once: true }}
                className='text-gray-700 leading-relaxed mb-8'
              >
                At Sparkle Inn, we focus on delivering a smooth, comfortable and
                memorable experience. For directions, reservations or special
                requests, simply get in touch — we’re here to ensure your stay
                is comfortable, convenient and unforgettable.
              </motion.p>

              <div className='space-y-6'>
                {/* EMAIL */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <h5 className='text-2xl font-bold text-gray-900 mb-2'>
                    Email
                  </h5>
                  <a
                    href='mailto:sparkleinn33@gmail.com'
                    className='block text-gray-700 text-[21px] !font-[300] hover:text-gold-600 transition'
                  >
                    sparkleinn33@gmail.com
                  </a>
                  <a
                    href='mailto:info@sparekleinn.com'
                    className='block text-gray-700 text-[21px] !font-[300] hover:text-gold-600 transition'
                  >
                    info@sparekleinn.com
                  </a>
                </motion.div>

                {/* PHONE */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <h5 className='text-2xl font-bold text-gray-900 mb-2'>
                    Phone
                  </h5>
                  <a
                    href='tel:+914562274233'
                    className='text-gray-700 text-[21px] !font-[300] hover:text-gold-600 transition'
                  >
                    04562 274 233
                  </a>
                </motion.div>

                {/* ADDRESS */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <h5 className='text-2xl font-bold text-gray-900 mb-2'>
                    Address
                  </h5>
                  <a
                    href='https://www.google.com/maps/search/?api=1&query=100+Sattur+Rd+near+Bus+Stand+Kaliappa+Nagar+Sivakasi+Tamil+Nadu+626123'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-gray-700 text-[21px] !font-[300] hover:text-gold-600 transition'
                  >
                    100, Sattur Rd, near Bus Stand, Kaliappa Nagar, Sivakasi,
                    Tamil Nadu 626123
                  </a>
                </motion.div>
              </div>
            </motion.div>

            {/* RIGHT FORM */}
            <motion.div
              initial={{ opacity: 0, x: 70 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className='bg-custom-light rounded-2xl p-10 shadow-xl border border-gray-100'
            >
              <motion.h3
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className='font-bold mb-8'
              >
                Send us a message
              </motion.h3>

              <div className='w-full'>
                <iframe
                  src='https://connect.irepute.in/file/sparkleinn/'
                  title='SparkleINN Contact Form'
                  className='w-full h-[600px] lg:h-[650px]'
                  loading='lazy'
                />
              </div>
            </motion.div>
          </div>
          <div className='w-full mt-6 contact-form'>
            <iframe
              src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3935.6998086018443!2d77.7983626750139!3d9.447700582294408!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b06cee673d17747%3A0x5a6706dcbda2ba4a!2sHotel%20Sparkle%20Inn!5e0!3m2!1sen!2sin!4v1771059092141!5m2!1sen!2sin'
              className='w-full h-[300px] sm:h-[380px] md:h-[450px] rounded-t-2xl'
              style={{ border: 0 }}
              loading='lazy'
              referrerPolicy='no-referrer-when-downgrade'
              allowFullScreen
              title='Hotel Sparkle Inn Location'
            ></iframe>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
