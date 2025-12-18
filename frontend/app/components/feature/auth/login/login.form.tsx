import { Github, Mail, Facebook, ArrowLeft } from "lucide-react";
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
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  loginSchema,
  type LoginSchema,
} from "~/lib/validation/auth/login.schema";
import type { LoginRequest } from "~/services/auth/dto/login.request";
import { authSerivce } from "~/services/auth/auth.service";
import { toast } from "sonner";
import { useAppDispatch } from "~/hooks/redux";
import { login } from "~/store/auth/auth.slice";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
    mode: "onSubmit",
  });

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleFormSubmit = handleSubmit(async (data) => {
    const request: LoginRequest = {
      username: data.username,
      password: data.password,
    };

    const res = await authSerivce.login(request);
    if (res.success && res.data) {
      dispatch(login(res.data));
      toast.success("Đăng nhập thành công");
      navigate("/");
    } else {
      toast.error("Username hoặc mật khẩu không chính xác");
    }
  });

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 px-4">
      <Card className="w-full max-w-md shadow-lg rounded-2xl">
        <CardHeader>
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/")}
              className="h-8 w-8"
              title="Quay về trang chủ"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </div>
          <h1 className="text-2xl font-bold text-center">Đăng nhập</h1>
          <p className="text-sm text-muted-foreground text-center mt-1">
            Chào mừng bạn quay lại 👋
          </p>
        </CardHeader>

        <CardContent>
          <form className="space-y-4" onSubmit={handleFormSubmit}>
            <div className="space-y-2">
              <Label htmlFor="email-or-username">Username</Label>
              <Input
                id="email-or-username"
                type="text"
                placeholder="Username"
                {...register("username")}
              />
              {errors.username && (
                <p className="text-red-500 text-sm">
                  {errors.username.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Mật khẩu</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                {...register("password")}
              />
              {errors.password && (
                <p className="text-red-500 text-sm">
                  {errors.password.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full mt-2"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Đang đăng nhập..." : "Đăng nhập"}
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
