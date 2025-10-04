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

const Register = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 px-4">
      <Card className="w-full max-w-md shadow-lg rounded-2xl">
        <CardHeader>
          <h1 className="text-2xl font-bold text-center">Đăng ký</h1>
          <p className="text-sm text-muted-foreground text-center mt-1">
            Tạo tài khoản mới để bắt đầu hành trình của bạn 🚀
          </p>
        </CardHeader>

        <CardContent>
          <form className="space-y-4">
            {/* Họ và tên / Tên đăng nhập */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Họ và tên</Label>
                <Input id="name" type="text" placeholder="Nguyễn Văn A" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="username">Tên đăng nhập</Label>
                <Input id="username" type="text" placeholder="username" />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="example@email.com" />
            </div>

            {/* Mật khẩu / Xác nhận mật khẩu */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="password">Mật khẩu</Label>
                <Input id="password" type="password" placeholder="••••••••" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirm-password">Xác nhận mật khẩu</Label>
                <Input
                  id="confirm-password"
                  type="password"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <Button type="submit" className="w-full mt-2">
              Đăng ký
            </Button>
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
          Đã có tài khoản?{" "}
          <Link to="/login" className="text-primary hover:underline ml-1">
            Đăng nhập
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
};

export default Register;
