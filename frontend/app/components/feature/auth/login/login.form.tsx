import { Github, Mail, Facebook } from "lucide-react";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Separator } from "~/components/ui/separator";
import SocialLogin from "../social-login";
import { Link } from "react-router";

const Login = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 px-4">
      <Card className="w-full max-w-md shadow-lg rounded-2xl">
        <CardHeader>
          <h1 className="text-2xl font-bold text-center">Đăng nhập</h1>
          <p className="text-sm text-muted-foreground text-center mt-1">
            Chào mừng bạn quay lại 👋
          </p>
        </CardHeader>

        <CardContent>
          <form className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email-or-username">Email hoặc username</Label>
              <Input
                id="email-or-username"
                type="text"
                placeholder="example@email.com hoặc username"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Mật khẩu</Label>
              <Input id="password" type="password" placeholder="••••••••" />
            </div>

            <Button type="submit" className="w-full mt-2">
              Đăng nhập
            </Button>

            <div className="text-right text-sm">
              <a href="#" className="text-primary hover:underline">
                Quên mật khẩu?
              </a>
            </div>
          </form>

          <div className="relative my-6">
            <Separator />
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-background px-2 text-xs text-muted-foreground">
              hoặc
            </span>
          </div>

          <SocialLogin />
        </CardContent>

        <CardFooter className="text-sm text-center flex justify-center">
          Chưa có tài khoản?{" "}
          <Link to={"/register"} className="text-primary hover:underline ml-1">
            Đăng ký ngay
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
};

export default Login;
