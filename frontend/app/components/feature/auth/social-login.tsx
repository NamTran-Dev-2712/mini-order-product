import { Mail, Github, Facebook } from "lucide-react";
import { Button } from "~/components/ui/button";

const SocialLogin = () => {
  return (
    <div className="flex flex-col space-y-2">
      <Button
        variant="outline"
        className="w-full flex items-center justify-center gap-2"
      >
        <Mail className="w-4 h-4" />
        Đăng nhập với Google
      </Button>
      <Button
        variant="outline"
        className="w-full flex items-center justify-center gap-2"
      >
        <Github className="w-4 h-4" />
        Đăng nhập với GitHub
      </Button>
      <Button
        variant="outline"
        className="w-full flex items-center justify-center gap-2"
      >
        <Facebook className="w-4 h-4 text-blue-600" />
        Đăng nhập với Facebook
      </Button>
    </div>
  );
};

export default SocialLogin;
