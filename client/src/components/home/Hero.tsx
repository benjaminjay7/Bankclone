import heroImage from "@assets/generated_images/modern_city_skyline_with_a_blue_tint_for_a_bank_hero_section.png";
import { LoginBox } from "./LoginBox";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <div className="relative w-full h-[600px] flex items-center justify-center bg-gray-100 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Banking Hero" 
          className="w-full h-full object-cover object-center"
        />
        {/* Subtle Overlay to ensure text readability if we had any on the image, and to tint it slightly blue */}
        <div className="absolute inset-0 bg-blue-900/10 mix-blend-multiply"></div>
      </div>

      <div className="container mx-auto px-4 z-10 h-full flex flex-col lg:flex-row items-center lg:items-start lg:justify-between py-12">
        
        {/* Login Box - Floating on the right or center on mobile */}
        <div className="order-2 lg:order-2 lg:mr-20 mt-8 lg:mt-12">
           <LoginBox />
        </div>

        {/* Promotional Text - Left Side */}
        <div className="order-1 lg:order-1 lg:mt-32 max-w-lg text-white drop-shadow-lg">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4 leading-tight">
            Enjoy $200
          </h1>
          <p className="text-xl lg:text-2xl font-medium mb-6">
            New Chase checking customers:
            <br />
            Open a Chase Total Checking® account and set up direct deposit.
          </p>
          <Button className="bg-green-700 hover:bg-green-800 text-white font-bold px-8 py-6 rounded text-lg border-2 border-transparent">
            Open an account
          </Button>
        </div>

      </div>
    </div>
  );
}
