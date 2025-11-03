function Pricing() {
  const pricingPlans = [
    { 
      name: 'Starter', 
      price: 19, 
      features: ['Up to 5 projects', '10 team members', 'Basic analytics', 'Email support'],
      popular: false
    },
    { 
      name: 'Professional', 
      price: 49, 
      features: ['Unlimited projects', '50 team members', 'Advanced analytics', 'Priority support', 'Custom integrations'],
      popular: true
    },
    { 
      name: 'Enterprise', 
      price: 99, 
      features: ['Unlimited everything', 'Custom integrations', 'Dedicated support', 'SLA guarantee', 'On-premise option'],
      popular: false
    },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-4 text-center">Simple Pricing</h1>
      <p className="text-center text-gray-600 mb-12 text-lg">Choose the plan that works for your team</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {pricingPlans.map((plan, index) => (
          <div 
            key={index} 
            className={`bg-white rounded-lg shadow-lg p-8 ${plan.popular ? 'border-4 border-blue-600 transform scale-105' : ''}`}
          >
            {plan.popular && (
              <div className="bg-blue-600 text-white text-center py-1 rounded-full mb-4 text-sm font-semibold">
                Most Popular
              </div>
            )}
            <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
            <div className="mb-6">
              <span className="text-5xl font-bold text-blue-600">${plan.price}</span>
              <span className="text-gray-600">/month</span>
            </div>
            <ul className="space-y-3 mb-6">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex items-center">
                  <span className="text-green-500 mr-2 text-xl">✓</span>
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
            <button className={`w-full py-3 rounded-lg font-semibold transition ${
              plan.popular
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}>
              Get Started
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Pricing

