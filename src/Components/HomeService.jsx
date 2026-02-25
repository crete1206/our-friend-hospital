import React from 'react'
import { FaHospitalAlt, FaEye, FaTooth } from "react-icons/fa";
import { GiAmbulance } from "react-icons/gi";
import { MdChildCare, MdPregnantWoman } from "react-icons/md";
import img1  from "../assets/bg1.jpg";
import img2  from "../assets/bg2.jpg";
import bg3  from "../assets/bg3.jpg";
import bg4  from "../assets/bg4.jpg";
import bg5  from "../assets/bg5.jpg";
import bg6  from "../assets/bg6.jpg";
const services = [
    {
        id: 1,
        title: "General Consultation",
        description: "We offer professional medical consultations for all age groups. Our doctors carefully assess your symptoms, provide accurate diagnosis, and guide you with the right treatment plan.",
        icon: FaHospitalAlt,
        Image:img1,
        link: "#"

    },
    {
        id: 2,
        title: "Eye Care",
        description: "Our eye care specialists provide vision testing, eye examinations, and treatment for common and complex eye conditions to help protect and improve your eyesight.",
        icon: FaEye,
        Image: img2,
        link: "#"

    },
    {
        id: 3,
        title: "Child Care",
        description: "We deliver specialized pediatric care to ensure the healthy growth and development of your child in a safe and friendly environment.",
        icon: MdChildCare,
        Image: bg3,
        link: "#"

    },
    {
        id: 4,
        title: "Obstetrics  & Gynecology",
        description: "Our maternity and women’s health services provide prenatal care, safe delivery support, and postnatal monitoring for both mother and baby.",
        icon: MdPregnantWoman,
        Image: bg4,
        link: "#"

    },
    {
        id: 5,
        title: "Emergency Care",
        description: "Our emergency department operates with speed and precision to handle urgent medical situations with immediate attention and professional care.",
        icon: GiAmbulance,
        Image:bg5,
        link: "#"

    },
    {
        id: 6,
        title: "Dental Care",        
        description: "We provide comprehensive dental services including check-ups, cleaning, fillings, and oral health treatments to keep your smile healthy and bright.",
        icon: FaTooth,
        Image: bg6,
        link: "#"

    },
]
const HomeService = () => {
  return (
    <div className='py-20 px-5 bg-gray-100'>
      <section className='flex flex-col justify-center items-center mb-5 '>
        <h5 className='text-sm font-bold text-blue-500 bg-blue-100 mb-5 w-fit px-5 py-3'>OUR SERVICES</h5>
        <h2 className='text-3xl md:text-5xl font-bold mb-10'>Explore Our Main Medical Services</h2>
      </section>
      <section className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 justify-between gap-5 '>
       {services.map((service, i) => {
        const Icon = service.icon
        return(
            <aside className='h-72 relative bg-white p-10 shadow-md hover:bg-blue-600 group transition-all duration-600 perspective-[1000px]'  key={i}>
              <div className='absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-100 transition duration-500'

              style={{background:`linear-gradient(to bottom, rgba(0, 0, 255, 0.733), rgba(0, 0, 255, 0.678)), 
              url(${service.Image}) no-repeat  center /cover`}}>
              </div>
              
              
              <div className='absolute z-10 '>
                
              <Icon className='text-blue-500 mb-5 text-5xl  group-hover:text-amber-300 transition duration-500 transform-style-preserve-3d  group-hover:rotate-y-180' />                                                                                   
              <h4 className='text-xl font-semibold mb-4 group-hover:text-white'>{service.title}</h4>
              <p className='text-gray-600 group-hover:text-white transition-all duration-300'>{service.description}</p>
              </div>
          </aside>

        )
          
       })}
        
        </section>
    </div>
  )
}

export default HomeService
