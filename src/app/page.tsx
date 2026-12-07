import Link from "next/link";
import { CheckCircle, Calendar, Upload, Phone } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Tax Season Banner */}
      <div className="tax-banner">
        <div className="max-w-7xl mx-auto px-4 text-sm">
          ⚠️ Tax Season 2027 Is Here! Book Your Appointment Now to Avoid Last-Minute Rushes & Penalties
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-primary-navy text-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight">
                Expert Tax Solutions That Work For You
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed">
                Professional tax preparation, bookkeeping, and IRS representation for individuals and businesses. Licensed CPA & EA with 20+ years experience.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="btn-secondary text-center">
                  Book Consultation
                </Link>
                <Link href="/portal" className="bg-white text-primary-navy px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 shadow-lg text-center inline-block">
                  Upload Documents Securely
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <img 
                src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=600" 
                alt="Professional tax consultation" 
                className="rounded-lg shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-neutral-light py-8 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="trust-badge text-center">
              <CheckCircle className="w-6 h-6 text-primary-green mx-auto mb-2" />
              <span className="font-semibold text-primary-navy">Licensed CPA & EA</span>
            </div>
            <div className="trust-badge text-center">
              <CheckCircle className="w-6 h-6 text-primary-green mx-auto mb-2" />
              <span className="font-semibold text-primary-navy">20+ Years Experience</span>
            </div>
            <div className="trust-badge text-center">
              <CheckCircle className="w-6 h-6 text-primary-green mx-auto mb-2" />
              <span className="font-semibold text-primary-navy">5,000+ Clients Served</span>
            </div>
            <div className="trust-badge text-center">
              <CheckCircle className="w-6 h-6 text-primary-green mx-auto mb-2" />
              <span className="font-semibold text-primary-navy">99% Accuracy Rate</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-navy mb-4">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive tax and accounting solutions tailored to your unique needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Personal Tax Preparation",
                description: "Accurate individual tax returns for employees, retirees, and self-employed professionals.",
                icon: <CheckCircle className="w-8 h-8 text-primary-green" />
              },
              {
                title: "Business Tax Services",
                description: "Comprehensive tax planning and filing for corporations, partnerships, and LLCs.",
                icon: <CheckCircle className="w-8 h-8 text-primary-green" />
              },
              {
                title: "Bookkeeping Services",
                description: "Monthly bookkeeping, financial statements, and ongoing financial management.",
                icon: <CheckCircle className="w-8 h-8 text-primary-green" />
              },
              {
                title: "IRS Representation",
                description: "Expert representation during audits, notices, and tax disputes.",
                icon: <CheckCircle className="w-8 h-8 text-primary-green" />
              },
              {
                title: "Tax Planning",
                description: "Strategic tax planning to minimize liabilities and maximize savings year-round.",
                icon: <CheckCircle className="w-8 h-8 text-primary-green" />
              },
              {
                title: "E-Filing Services",
                description: "Fast, secure electronic filing with instant confirmation and tracking.",
                icon: <CheckCircle className="w-8 h-8 text-primary-green" />
              }
            ].map((service, index) => (
              <div key={index} className="service-card">
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-xl font-heading font-semibold text-primary-navy mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <Link href="/services" className="text-primary-green font-medium hover:text-primary-navy transition-colors">
                  Learn More →
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services" className="btn-primary inline-block">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-neutral-light py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-navy mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Simple, straightforward process to get your taxes done right
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                step: "1",
                title: "Schedule Consultation",
                description: "Book your free consultation online or by phone. We'll discuss your specific needs and answer any questions."
              },
              {
                step: "2",
                title: "Upload Documents Securely",
                description: "Use our encrypted portal to securely upload all necessary documents. No email transfers needed."
              },
              {
                step: "3",
                title: "We Handle Everything",
                description: "Our experts prepare, review, and file your returns. We handle everything so you don't have to."
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary-navy text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  {item.step}
                </div>
                <h3 className="text-xl font-heading font-semibold text-primary-navy mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/contact" className="btn-primary inline-block">
              Start Your Journey
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-navy mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it - hear from our satisfied clients
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "Lavien Tax Service made tax season stress-free. They handled everything professionally and found deductions I didn't even know existed!",
                author: "Sarah Johnson",
                role: "Small Business Owner"
              },
              {
                quote: "The best tax preparers I've worked with in 20 years. Their expertise saved me thousands and they're always available when I have questions.",
                author: "Michael Chen",
                role: "Self-Employed Consultant"
              },
              {
                quote: "Professional, knowledgeable, and truly caring. They treat every client like family and go above and beyond to ensure accuracy.",
                author: "Jennifer Martinez",
                role: "Retiree"
              }
            ].map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="flex items-center mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 italic mb-4">"{testimonial.quote}"</p>
                <div className="font-semibold text-primary-navy">{testimonial.author}</div>
                <div className="text-sm text-gray-500">{testimonial.role}</div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/resources#testimonials" className="text-primary-green font-medium hover:text-primary-navy transition-colors">
              Read More Reviews →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="bg-neutral-light py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-navy mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Common questions answered by our tax experts
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                question: "When should I start preparing for tax season?",
                answer: "Ideally, you should start gathering documents as soon as the new year begins. However, we accept clients throughout the year and can help even if you're waiting on certain documents."
              },
              {
                question: "What documents do I need to bring?",
                answer: "Common documents include W-2s, 1099s, bank statements, investment records, medical expenses, charitable contributions, and mortgage interest statements. We'll provide a detailed checklist based on your situation."
              },
              {
                question: "How much does tax preparation cost?",
                answer: "Fees vary based on complexity. Simple returns start at $150, while business returns may range from $500-$2000+. We offer transparent pricing with no hidden fees."
              }
            ].map((faq, index) => (
              <div key={index} className="faq-item">
                <details className="group">
                  <summary className="faq-question cursor-pointer list-none">
                    {faq.question}
                    <svg className="w-5 h-5 transform group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <p className="faq-answer mt-2">{faq.answer}</p>
                </details>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/faq" className="btn-secondary inline-block">
              View All FAQs
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-primary-navy text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
            Ready to File With Confidence?
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Get expert tax preparation today and peace of mind for tomorrow
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-secondary text-center">
              Book Consultation
            </Link>
            <a href="tel:+15551234567" className="bg-white text-primary-navy px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 shadow-lg text-center inline-flex items-center justify-center space-x-2">
              <Phone className="w-5 h-5" />
              <span>Call (555) 123-4567</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
