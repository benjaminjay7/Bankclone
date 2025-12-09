import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export function LoginBox() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="bg-white rounded shadow-lg w-full max-w-sm overflow-hidden z-10 relative mt-8 lg:mt-0">
      <div className="flex text-sm font-medium border-b">
        <button className="flex-1 py-3 text-primary border-t-2 border-primary bg-white">
          Sign In
        </button>
        <button className="flex-1 py-3 text-gray-500 bg-gray-50 hover:bg-gray-100">
          Open an account
        </button>
      </div>
      
      <div className="p-6 flex flex-col gap-4">
        <div className="space-y-2">
          <div className="relative">
            <Input 
              type="text" 
              placeholder="Username" 
              className="h-12 bg-gray-50 border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-gray-500"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              data-testid="input-username"
            />
          </div>
          <div className="relative">
            <Input 
              type="password" 
              placeholder="Password" 
              className="h-12 bg-gray-50 border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-gray-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              data-testid="input-password"
            />
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox id="remember" className="data-[state=checked]:bg-green-700 data-[state=checked]:border-green-700" />
          <Label htmlFor="remember" className="text-sm text-gray-600 font-normal cursor-pointer">Remember me</Label>
        </div>

        <Button className="w-full bg-primary hover:bg-blue-700 text-white font-bold h-10 text-base shadow-sm" data-testid="button-signin">
          Sign in
        </Button>

        <div className="flex flex-col gap-2 pt-2 text-center text-sm">
          <a href="#" className="text-primary hover:underline">Forgot username/password?</a>
          <a href="#" className="text-primary hover:underline">Not enrolled? Sign up now.</a>
        </div>
      </div>
    </div>
  );
}
