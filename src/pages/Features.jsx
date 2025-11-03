function Features() {
  const features = [
    { 
      icon: '⚡', 
      title: 'Automation', 
      description: 'Automate repetitive tasks and workflows',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop'
    },
    { 
      icon: '📊', 
      title: 'Analytics', 
      description: 'Track performance with detailed insights',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop'
    },
    { 
      icon: '👥', 
      title: 'Collaboration', 
      description: 'Work together seamlessly with your team',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop'
    },
    { 
      icon: '🔔', 
      title: 'Notifications', 
      description: 'Stay updated with real-time alerts',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop'
    },
    { 
      icon: '📱', 
      title: 'Mobile Access', 
      description: 'Manage projects on the go',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop'
    },
    { 
      icon: '🔒', 
      title: 'Secure', 
      description: 'Enterprise-grade security and encryption',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop'
    },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-4 text-center">All Features</h1>
      <p className="text-center text-gray-600 mb-12 text-lg">Everything you need to manage your projects effectively</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {features.map((feature, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
            <img 
              src={feature.image} 
              alt={feature.title} 
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center">
                  <span className="text-2xl">{feature.icon}</span>
                </div>
                <h3 className="text-2xl font-semibold">{feature.title}</h3>
              </div>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Features

