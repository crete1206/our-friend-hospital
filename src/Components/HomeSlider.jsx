"use client";

import { Carousel } from "flowbite-react";
import { Link } from "react-router-dom";
import greatcare from "../assets/greatcare.jpg";
import care from "../assets/carer.jpg";

function HomeSlider() {
  return (
    <div className=" w-full ">
      <Carousel
        className="h-[80vh] w-full [&>div]:overflow-hidden"
        slideInterval={5000}
      >
        <div
          className="flex h-full bg-center  bg-cover items-center justify-center relative bg-gray-400  dark:text-white"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1666887360726-f55472d96c34?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D') ",
          }}
        >
          <div className="absolute inset-0  bg-black/40 top-1/5 left-20 h-fit w-1/3 p-5 rounded ">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Your Health, Our Friend
            </h1>
            <p className="mb-6 text-lg">
              Providing compassionate, professional healthcare with a friendly
              touch.
            </p>
            <Link
              to="/appointment"
              className="inline-block bg-amber-600 hover:bg-blue-500 rounded px-6 py-4"
            >
              Book Appointment
            </Link>
          </div>
        </div>

        <div
          className="flex h-full bg-center bg-cover items-center justify-center relative bg-gray-400  dark:text-white"
          style={{
            backgroundImage:
              "url('https://img.freepik.com/free-photo/african-american-man-woman-talking-girl-hospital-ward-about-healing-treatment-diagnosis-doctors-examining-sick-young-patient-with-cervical-neck-collar-sitting-bed_482257-16515.jpg')",
          }}
        >
          <div className="absolute inset-0  bg-black/40 top-1/5 left-[60%] h-fit w-1/3 p-5 rounded ">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Diagnosis Before Treatment
            </h1>
            <p className="mb-6 text-lg">
              We go beyond symptoms to find the root cause of your health
              concerns.
            </p>
            <Link
              to="/appointment"
              className="inline-block bg-amber-600 hover:bg-blue-500 rounded px-6 py-4"
            >
              Learn About Our Approach
            </Link>
          </div>
        </div>
        <div
          className="flex h-full bg-center bg-cover items-center justify-center relative bg-gray-400  dark:text-white"
          style={{
            backgroundImage:
              "url('https://img.freepik.com/free-photo/side-view-doctor-explaining-radiography_23-2149726967.jpg')",
          }}
        >
          <div className="absolute inset-0  bg-black/40 top-1/5 left-20 h-fit w-1/3 p-5 rounded ">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Holistic Care for Your Well-being
            </h1>
            <p className="mb-6 text-lg">
              Caring for your physical, emotional, and mental health.
            </p>
            <Link
              to="/appointment"
              className="inline-block bg-amber-600 hover:bg-blue-500 rounded px-6 py-4"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </Carousel>
      <main className=" container mx-auto grid lg:grid-cols-3 gap-10 py-20  items-start">
        <div>
          <img
            src={greatcare}
            className="w-full h-64 object-cover "
            alt="great care"
          />
          <h1 className="mt-6 text-xl font-bold text-gray-800 ">
            Accurate Diagnosis & Consultation
          </h1>
          <p className=" mt-3 text-gray-600 leading-relaxed">
            At Our Friend Hospital, we believe treatment must begin with proper
            diagnosis. We carefully examine every patient to identify the root
            cause of illness before prescribing medication. Our consultations
            are thorough, compassionate, and focused on long-term wellness.
          </p>
        </div>
        <div>
          <img
            src={care}
            className="w-full h-64 object-cover  "
            alt="great care"
          />
          <h1 className="mt-6 text-xl font-bold text-gray-800 ">
            Compassionate & Friendly Care
          </h1>
          <p className=" mt-3 text-gray-600 leading-relaxed">
            We treat every patient as a friend. Our team provides professional
            healthcare in a warm and respectful environment. From check-up to
            recovery, we ensure you feel heard, valued, and supported throughout
            your healthcare journey.
          </p>
        </div>
        <div className="bg-blue-500 p-10 rounded-lg shadow-lg text-white">
          <div>
            <h3 className="text-2xl font-bold mb-6">Working Time</h3>
            <p className="mb-8 text-white/90">
              Our doors are open to provide quality and friendly healthcare
              services throughout the week. Visit us during the hours below:
            </p>
          </div>
          <div className="space-y-6">
            <div className="flex justify-between border-b border-dashed border-white/30 pb-4">
              <span> Monday – Wednesday</span>
              <span>-</span> <span>9:00 AM - 7:00 PM</span>
            </div>

            <div className="flex justify-between border-b border-dashed border-white/30 pb-4">
              <span>Thursday</span> <span>-</span>{" "}
              <span>9:00 AM - 6:30 PM</span>
            </div>

            <div className="flex justify-between border-b border-dashed border-white/30 pb-4">
              <span>Friday</span> <span>-</span> <span>9:00 AM - 6:00 PM</span>
            </div>
            <div className="flex justify-between border-b border-dashed border-white/30 pb-4">
              <span>Saturday</span> <span>-</span>{" "}
              <span>9:00 AM - 4:00 PM</span>
            </div>
            <div className="flex justify-between border-b border-dashed border-white/30 pb-4">
              <span>Sunday</span> <span>-</span> <span>Closed</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
export default HomeSlider;
