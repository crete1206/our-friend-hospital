import React from 'react'
import ceo from "../assets/team/Muhammed-isa.jpg";
import { Link } from 'react-router-dom'
import { Accordion, AccordionContent, AccordionPanel, AccordionTitle } from "flowbite-react";

const FaqFrequently = () => {
  return (
    <div className='m-6 md:m-10 lg:m-20 grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-20'>
      
      {/* MAIN FAQ SECTION */}
      <section className='col-span-1 lg:col-span-2'>
        <div>
          <h1 className='text-3xl md:text-4xl font-bold mt-10 lg:mt-20 mb-6'>Frequently Asked Questions</h1>
          <p className='text-gray-600 leading-relaxed'>
            At Our Friend Hospital, we believe in clear communication. Below are answers to the most common 
            questions our patients ask. If you can't find what you're looking for, feel free to contact 
            our support team 24/7.
          </p>
        </div>

        {/* 1. General Questions */}
        <div className='mt-10'>
          <h1 className='font-bold text-blue-500 text-2xl mb-6'>1. General Questions</h1>
          <Accordion collapseAll>
            <AccordionPanel>
              <AccordionTitle>How do I book an appointment?</AccordionTitle>
              <AccordionContent>
                <p className="mb-2 text-gray-500">
                  You can book an appointment directly through our website by clicking the "Book Appointment" 
                  button, or by calling our reception desk at (800) 569-7890.
                </p>
              </AccordionContent>
            </AccordionPanel>

            <AccordionPanel>
              <AccordionTitle>What insurance providers do you accept?</AccordionTitle>
              <AccordionContent>
                <p className="mb-2 text-gray-500">
                  We partner with a wide range of HMOs and private insurance providers. Please visit our 
                  HMO page or contact us to verify if your specific plan is covered.
                </p>
              </AccordionContent>
            </AccordionPanel>
          </Accordion>
        </div>

        {/* 2. Medical Treatment */}
        <div className='mt-10'>
          <h1 className='font-bold text-blue-500 text-2xl mb-6'>2. Medical Treatment Questions</h1>
          <Accordion collapseAll>
            <AccordionPanel>
              <AccordionTitle>What should I bring for my first consultation?</AccordionTitle>
              <AccordionContent>
                <p className="mb-2 text-gray-500">
                  Please bring a valid ID, your insurance card, and any previous medical records or 
                  medications you are currently taking to help our doctors provide the best care.
                </p>
              </AccordionContent>
            </AccordionPanel>

            <AccordionPanel>
              <AccordionTitle>How long does a typical check-up take?</AccordionTitle>
              <AccordionContent>
                <p className="mb-2 text-gray-500">
                  A general consultation usually takes between 20 to 45 minutes, depending on the 
                  complexity of the case and the diagnostic tests required.
                </p>
              </AccordionContent>
            </AccordionPanel>
          </Accordion>
        </div>

        {/* 3. Emergency Help */}
        <div className='mt-10'>
          <h1 className='font-bold text-blue-500 text-2xl mb-6'>3. Emergency Help Questions</h1>
          <Accordion collapseAll>
            <AccordionPanel>
              <AccordionTitle>Do you offer 24/7 emergency services?</AccordionTitle>
              <AccordionContent>
                <p className="mb-2 text-gray-500">
                  Yes, our Emergency Department is open 24 hours a day, 7 days a week, including 
                  public holidays, to handle urgent medical situations.
                </p>
              </AccordionContent>
            </AccordionPanel>

            <AccordionPanel>
              <AccordionTitle>What constitutes a medical emergency?</AccordionTitle>
              <AccordionContent>
                <p className="mb-2 text-gray-500">
                  Severe chest pain, difficulty breathing, heavy bleeding, sudden confusion, or 
                  loss of consciousness are all medical emergencies. Please call our hotline immediately.
                </p>
              </AccordionContent>
            </AccordionPanel>
          </Accordion>
        </div>
      </section>
      
      {/* SIDEBAR SECTION */}
      <div className="space-y-10">

        {/* Founder Card */}
        <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
          <img
            src={ceo}
            alt="Founder"
            className="w-28 h-28 mx-auto rounded-full object-cover shadow-md mb-4"
          />

          <h3 className="text-2xl font-bold text-gray-800">
            Dr. Isa Muhammed
          </h3>

          <p className="text-gray-500 mb-2">
            Chief Medical Officer
          </p>

          <p className="text-amber-600 font-medium mb-4">
            📞 +234 800 123 4567
          </p>

          <p className="text-gray-600 text-lg leading-relaxed">
            Our founder is a dedicated healthcare professional with years of experience committed to improving community health.
          </p>
        </div>

        {/* Working Hours */}
        <div className="bg-blue-600 p-8 rounded-2xl shadow-lg text-white">
          <h4 className="text-2xl font-bold mb-4">
            Working Hours
          </h4>

          <div className="space-y-6">

            <div className="flex justify-between border-b border-dashed border-white/30 pb-4">
              <span>Monday – Wednesday</span>
              <span>9:00 AM - 7:00 PM</span>
            </div>

            <div className="flex justify-between border-b border-dashed border-white/30 pb-4">
              <span>Thursday</span>
              <span>9:00 AM - 6:30 PM</span>
            </div>

            <div className="flex justify-between border-b border-dashed border-white/30 pb-4">
              <span>Friday</span>
              <span>9:00 AM - 6:00 PM</span>
            </div>

            <div className="flex justify-between border-b border-dashed border-white/30 pb-4">
              <span>Saturday</span>
              <span>9:00 AM - 4:00 PM</span>
            </div>

            <div className="flex justify-between">
              <span>Sunday</span>
              <span>Closed</span>
            </div>

          </div>
        </div>

      </div>

    </div>
  )
}

export default FaqFrequently
