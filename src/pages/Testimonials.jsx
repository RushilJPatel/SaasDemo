function Testimonials() {
  const testimonials = [
    { 
      name: 'Alex Chen', 
      role: 'CEO, TechStart', 
      quote: 'TaskFlow transformed how we manage projects. Incredible tool!',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
      rating: 5
    },
    { 
      name: 'Sarah Johnson', 
      role: 'Project Manager', 
      quote: 'The automation features saved us hours every week.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
      rating: 5
    },
    { 
      name: 'Mike Davis', 
      role: 'Team Lead', 
      quote: 'Best project management software we\'ve ever used.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
      rating: 5
    },
    { 
      name: 'Emily Rodriguez', 
      role: 'Operations Director', 
      quote: 'The analytics dashboard gives us insights we never had before.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
      rating: 5
    },
    { 
      name: 'David Kim', 
      role: 'CTO, InnovateLab', 
      quote: 'Seamless collaboration across our distributed team.',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop',
      rating: 5
    },
    { 
      name: 'Lisa Wang', 
      role: 'Product Manager', 
      quote: 'TaskFlow made our workflow 3x more efficient. Highly recommend!',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop',
      rating: 5
    },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-4 text-center">What Our Customers Say</h1>
      <p className="text-center text-gray-600 mb-12 text-lg">Don't just take our word for it</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition">
            <div className="flex items-center gap-3 mb-4">
              <img 
                src={testimonial.image} 
                alt={testimonial.name} 
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </div>
            <div className="flex mb-3">
              {[...Array(testimonial.rating)].map((_, i) => (
                <span key={i} className="text-yellow-400">⭐</span>
              ))}
            </div>
            <p className="text-gray-600 italic">"{testimonial.quote}"</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Testimonials

