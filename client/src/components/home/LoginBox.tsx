import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export function LoginBox() {
  const [activeTab, setActiveTab] = useState<"signin" | "register">("signin");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!username || !password) {
      toast.error("Please enter both username and password");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(`Welcome back, ${data.username}!`);
        setUsername("");
        setPassword("");
        window.location.reload();
      } else {
        toast.error(data.message || "Login failed");
      }
    } catch (error) {
      toast.error("An error occurred during login");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!username || !password) {
      toast.error("Please enter both username and password");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters long");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(`Account created successfully! Welcome, ${data.username}!`);
        setUsername("");
        setPassword("");
        window.location.reload();
      } else {
        toast.error(data.message || "Registration failed");
      }
    } catch (error) {
      toast.error("An error occurred during registration");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = activeTab === "signin" ? handleLogin : handleRegister;

  return (
    <div className="bg-white rounded shadow-lg w-full max-w-sm overflow-hidden z-10 relative mt-8 lg:mt-0">
      <div className="flex text-sm font-medium border-b">
        <button 
          className={`flex-1 py-3 ${activeTab === "signin" ? "text-primary border-t-2 border-primary bg-white" : "text-gray-500 bg-gray-50 hover:bg-gray-100"}`}
          onClick={() => setActiveTab("signin")}
          data-testid="tab-signin"
        >
          Sign In
        </button>
        <button 
          className={`flex-1 py-3 ${activeTab === "register" ? "text-primary border-t-2 border-primary bg-white" : "text-gray-500 bg-gray-50 hover:bg-gray-100"}`}
          onClick={() => setActiveTab("register")}
          data-testid="tab-register"
        >
          Open an account
        </button>
      </div>
      
      <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
        <div className="space-y-2">
          <div className="relative">
            <Input 
              type="text" 
              placeholder="Username" 
              className="h-12 bg-gray-50 border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-gray-500"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              data-testid="input-username"
              disabled={isLoading}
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
              disabled={isLoading}
            />
          </div>
        </div>

        {activeTab === "signin" && (
          <div className="flex items-center space-x-2">
            <Checkbox id="remember" className="data-[state=checked]:bg-green-700 data-[state=checked]:border-green-700" />
            <Label htmlFor="remember" className="text-sm text-gray-600 font-normal cursor-pointer">Remember me</Label>
          </div>
        )}

        <Button 
          type="submit"
          className="w-full bg-primary hover:bg-blue-700 text-white font-bold h-10 text-base shadow-sm" 
          data-testid={activeTab === "signin" ? "button-signin" : "button-register"}
          disabled={isLoading}
        >
          {isLoading ? "Please wait..." : activeTab === "signin" ? "Sign in" : "Create account"}
        </Button>

        {activeTab === "signin" && (
          <div className="flex flex-col gap-2 pt-2 text-center text-sm">
            <a href="#" className="text-primary hover:underline">Forgot username/password?</a>
            <a href="#" className="text-primary hover:underline" onClick={(e) => { e.preventDefault(); setActiveTab("register"); }}>Not enrolled? Sign up now.</a>
          </div>
        )}
      </form>
    </div>
  );
}
