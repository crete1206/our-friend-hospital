import React from 'react'
import { FaHospitalAlt } from "react-icons/fa";


const services = [
    {
        id: 1,
        title: "General Consultation",
        description: "We offer professional medical consultations for all age groups. Our doctors carefully assess your symptoms, provide accurate diagnosis, and guide you with the right treatment plan.",
        icon: FaHospitalAlt,
        Image: "https://images.unsplash.com/photo-1666887360726-f55472d96c34?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        link: "#"

    },
    {
        id: 2,
        title: "Eye Care",
        description: "Our eye care specialists provide vision testing, eye examinations, and treatment for common and complex eye conditions to help protect and improve your eyesight.",
        icon: FaHospitalAlt,
        Image: "https://images.unsplash.com/photo-1666887360726-f55472d96c34?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        link: "#"

    },
    {
        id: 3,
        title: "Child Care",
        description: "We deliver specialized pediatric care to ensure the healthy growth and development of your child in a safe and friendly environment.",
        icon: FaHospitalAlt,
        Image: "https://images.unsplash.com/photo-1666887360726-f55472d96c34?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        link: "#"

    },
    {
        id: 4,
        title: "Obstetrics  & Gynecology",
        description: "Our maternity and women’s health services provide prenatal care, safe delivery support, and postnatal monitoring for both mother and baby.",
        icon: FaHospitalAlt,
        Image: "https://images.unsplash.com/photo-1666887360726-f55472d96c34?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        link: "#"

    },
    {
        id: 5,
        title: "Emergency Care",
        description: "Our emergency department operates with speed and precision to handle urgent medical situations with immediate attention and professional care.",
        icon: FaHospitalAlt,
        Image: "https://images.unsplash.com/photo-1666887360726-f55472d96c34?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        link: "#"

    },
    {
        id: 6,
        title: "Dental Care",        
        description: "We provide comprehensive dental services including check-ups, cleaning, fillings, and oral health treatments to keep your smile healthy and bright.",
        icon: FaHospitalAlt,
        Image: "https://images.unsplash.com/photo-1666887360726-f55472d96c34?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        link: "#"

    },
]
const HomeService = () => {
  return (
    <div>
      <section>
        <h5>OUR SERVICES</h5>
        <h2>Explore Our Main Medical Services</h2>
      </section>
      <section className='grid grid-cols-3'>
       {services.map((service, i) => {
        const Icon = service.icon
        return(
            <aside key={i}>
            <Icon/>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </aside>

        )
          
       })}
        i
       
      
       
      </section>
    </div>
  )
}

export default HomeService
