'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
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
          <h1 className='text-4xl md:text-5xl font-bold mb-4'>Contact Us</h1>
        </div>
        <div className='relative bg-white'>
          {/* Heading */}

          <div className=' grid grid-cols-1 py-20 mx-auto px-4 max-w-7xl lg:grid-cols-2 gap-16 items-stretch'>
            {/* LEFT INFO */}
            <div className='relative bg-[#faf9f5]/80 backdrop-blur rounded-2xl p-10 shadow-xl border border-gray-100'>
              <div className='absolute left-0 top-10 bottom-10 w-1 bg-gold-600 rounded-full'></div>

              <h3 className='text-2xl font-bold text-gray-900 mb-6'>
                We’d love to hear from you.
              </h3>

              <p className='text-gray-700 leading-relaxed mb-8'>
                At Sparkle Inn, we focus on delivering a smooth, comfortable and
                memorable experience. For directions, reservations or special
                requests, simply get in touch, we’re here to ensure your stay is
                comfortable, convenient and unforgettable
              </p>

              <div className='space-y-6'>
                <div>
                  <h5 className='text-2xl font-bold text-gray-900 mb-2'>
                    Email
                  </h5>
                  <a
                    href='mailto:sparkleinn33@gmail.com'
                    className='text-gray-700 text-[21px] !font-[300] leading-relaxed mb-8 hover:text-gold-600 transition'
                  >
                    sparkleinn33@gmail.com
                  </a><br/>
                  <a
                    href='mailto:info@sparekleinn.com'
                    className='text-gray-700 text-[21px] !font-[300] leading-relaxed mb-8 hover:text-gold-600 transition'
                  >
                    info@sparekleinn.com
                  </a>
                </div>

                <div>
                  <h5 className='text-2xl font-bold text-gray-900 mb-2'>
                    Phone
                  </h5>
                  <a
                    href='tel:+914562274233'
                    className='text-gray-700 text-[21px] !font-[300] leading-relaxed mb-8 hover:text-gold-600 transition'
                  >
                    04562 274 233
                  </a>
                </div>

                <div>
                  <h5 className='text-2xl font-bold text-gray-900 mb-2'>
                    Address
                  </h5>
                  <a
                    href='https://www.google.com/maps/search/?api=1&query=100+Sattur+Rd+near+Bus+Stand+Kaliappa+Nagar+Sivakasi+Tamil+Nadu+626123'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-gray-700 !font-[300] leading-relaxed mb-8 text-[21px] hover:text-gold-600 transition'
                  >
                    100, Sattur Rd, near Bus Stand, Kaliappa Nagar, Sivakasi,
                    Tamil Nadu 626123
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT FORM */}
            <div className='bg-custom-light rounded-2xl p-10 shadow-xl border border-gray-100'>
              <h3 className='text-2xl font-bold text-gray-900 mb-8'>
                Send us a message
              </h3>

              <form onSubmit={handleSubmit} className='space-y-10'>
                {/* FormSubmit hidden fields */}
                <input type='hidden' name='_captcha' value='false' />

                <input
                  type='hidden'
                  name='_subject'
                  value='SparkleINN - New Contact Form Submission'
                />
                <input
                  type='hidden'
                  name='_fromname'
                  value='SparkleINN Contact Form'
                />

                <input type='hidden' name='_template' value='list' />

                {/* Name */}
                <div className='relative'>
                  <Input
                    name='name' // ✅ Important
                    placeholder='Your name'
                    required
                    className='!text-[20px] !text-[#4D4D4D] w-full px-4 py-6 border border-gray-300 rounded-lg focus:outline-none focus:border-gold-600'
                  />
                </div>

                {/* Email */}
                <div className='relative'>
                  <Input
                    name='email' // ✅ Important
                    type='email'
                    placeholder='your@email.com'
                    required
                    className='!text-[20px] text-[#4D4D4D] w-full px-4 py-6 border border-gray-300 rounded-lg focus:outline-none focus:border-gold-600'
                  />
                </div>

                {/* Message */}
                <div className='relative'>
                  <Textarea
                    name='message' // ✅ Important
                    rows={5}
                    placeholder='Write your message...'
                    required
                    className='peer !text-[20px] text-[#4D4D4D] w-full px-4 py-6 border border-gray-300 rounded-lg focus:outline-none focus:border-gold-600'
                  />
                </div>

                {/* Success / Error Messages */}
                {success === true && (
                  <p className='text-green-600 !font-[300] !text-[21px] mt-4'>
                    Message sent successfully!
                  </p>
                )}

                {success === false && (
                  <p className='text-red-600 !font-[300] !text-[21px] mt-4'>
                    Something went wrong!
                  </p>
                )}

                {/* Submit Button */}
                <Button
                  type='submit'
                  className='w-full bg-gold-600 text-[20px] text-white py-3 rounded-lg font-medium hover:bg-gold-700 py-7 transition-all shadow-md hover:shadow-lg cursor-pointer'
                >
                  Send Message
                </Button>
              </form>
            </div>
          </div>
          <div className='w-full mt-6'>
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
