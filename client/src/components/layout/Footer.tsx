export function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-600 py-12 border-t border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-6 text-sm mb-8">
          <a href="#" className="hover:text-primary hover:underline">Contact us</a>
          <a href="#" className="hover:text-primary hover:underline">Privacy</a>
          <a href="#" className="hover:text-primary hover:underline">Security</a>
          <a href="#" className="hover:text-primary hover:underline">Terms of use</a>
          <a href="#" className="hover:text-primary hover:underline">Accessibility</a>
          <a href="#" className="hover:text-primary hover:underline">SAFE Act: Chase Mortgage Loan Originators</a>
          <a href="#" className="hover:text-primary hover:underline">Fair Lending</a>
          <a href="#" className="hover:text-primary hover:underline">About Chase</a>
          <a href="#" className="hover:text-primary hover:underline">J.P. Morgan</a>
          <a href="#" className="hover:text-primary hover:underline">Chase Canada</a>
          <a href="#" className="hover:text-primary hover:underline">Careers</a>
        </div>

        <div className="text-xs text-center space-y-4 max-w-4xl mx-auto">
          <p>
            "Chase," "JPMorgan," "JPMorgan Chase," the JPMorgan Chase logo and the Octagon Symbol are trademarks of JPMorgan Chase Bank, N.A. JPMorgan Chase Bank, N.A. is a wholly-owned subsidiary of JPMorgan Chase & Co.
          </p>
          <p>
            "Chase Private Client" is the brand name for a banking and investment product and service offering.
          </p>
          <div className="flex justify-center items-center gap-4 mt-6">
            <span className="font-bold">Member FDIC</span>
            <span>Equal Housing Lender</span>
          </div>
          <p className="mt-4 text-gray-400">
            © 2025 JPMorgan Chase & Co.
          </p>
        </div>
      </div>
    </footer>
  );
}
