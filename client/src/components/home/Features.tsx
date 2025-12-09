import { CreditCard, Home, Car, TrendingUp, Building2, Wallet } from "lucide-react";

export function Features() {
  const features = [
    {
      icon: <Wallet className="w-8 h-8 text-primary" />,
      title: "Checking",
      description: "Choose the checking account that works best for you. See our Chase Total Checking® offer for new customers. Make purchases with your debit card, and bank from almost anywhere by phone, tablet or computer and more than 15,000 ATMs and more than 4,700 branches."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-primary" />,
      title: "Savings",
      description: "It’s never too early to begin saving. Open a savings account or open a Certificate of Deposit (see interest rates) and start saving your money."
    },
    {
      icon: <CreditCard className="w-8 h-8 text-primary" />,
      title: "Credit Cards",
      description: "Choose from our Chase credit cards to help you buy what you need. Many offer rewards that can be redeemed for cash back, or for rewards at companies like Disney, Marriott, Hyatt, United or Southwest Airlines."
    },
    {
      icon: <Home className="w-8 h-8 text-primary" />,
      title: "Home Loans",
      description: "Get a mortgage, low down payment mortgage, jumbo mortgage or refinance your home with Chase. In our Learning Center, you can see today's mortgage rates and calculate what you can afford with our mortgage calculator before applying for a mortgage."
    },
    {
      icon: <Car className="w-8 h-8 text-primary" />,
      title: "Auto",
      description: "Chase Auto is here to help you get the right car. Apply for auto financing for a new or used car with Chase. Use the payment calculator to estimate monthly payments."
    },
    {
      icon: <Building2 className="w-8 h-8 text-primary" />,
      title: "Business",
      description: "With Business Banking, you’ll receive guidance from a team of business professionals who specialize in helping improve cash flow, providing credit solutions, and on managing payroll."
    }
  ];

  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">Choose what's right for you</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center p-6 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer group">
              <div className="mb-4 p-4 bg-blue-50 rounded-full group-hover:bg-blue-100 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
