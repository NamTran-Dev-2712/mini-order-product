import { Card, CardContent } from "~/components/ui/card";
import { Label } from "~/components/ui/label";
import { Badge } from "~/components/ui/badge";
import { CreditCard, Wallet, CheckCircle2 } from "lucide-react";
import { cn } from "~/lib/utils";

export type PaymentMethod = "cod" | "online";

interface PaymentMethodOption {
  id: PaymentMethod;
  name: string;
  description: string;
  icon: React.ReactNode;
  badge?: string;
  available: boolean;
}

interface CheckoutPaymentMethodProps {
  selectedMethod?: PaymentMethod;
  onMethodChange?: (method: PaymentMethod) => void;
}

const CheckoutPaymentMethod = ({
  selectedMethod = "cod",
  onMethodChange,
}: CheckoutPaymentMethodProps) => {
  const paymentMethods: PaymentMethodOption[] = [
    {
      id: "cod",
      name: "Thanh toán khi nhận hàng",
      description: "Thanh toán bằng tiền mặt khi nhận được hàng",
      icon: <Wallet className="h-5 w-5" />,
      available: true,
    },
    {
      id: "online",
      name: "Thanh toán online",
      description: "Thanh toán qua thẻ ATM, ví điện tử, QR Code",
      icon: <CreditCard className="h-5 w-5" />,
      badge: "Sắp ra mắt",
      available: false,
    },
  ];

  const handleMethodClick = (method: PaymentMethodOption) => {
    if (method.available && onMethodChange) {
      onMethodChange(method.id);
    }
  };

  return (
    <Card>
      <CardContent className="p-6 space-y-4">
        <div>
          <h2 className="text-xl font-bold">Phương thức thanh toán</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Chọn phương thức thanh toán phù hợp với bạn
          </p>
        </div>

        <div className="grid gap-3">
          {paymentMethods.map((method) => (
            <div
              key={method.id}
              className={cn(
                "relative border-2 rounded-lg p-4 transition-all cursor-pointer",
                selectedMethod === method.id && method.available
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50",
                !method.available && "opacity-60 cursor-not-allowed",
              )}
              onClick={() => handleMethodClick(method)}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div
                  className={cn(
                    "shrink-0 w-12 h-12 rounded-lg flex items-center justify-center",
                    selectedMethod === method.id && method.available
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground",
                  )}
                >
                  {method.icon}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Label className="text-base font-semibold cursor-pointer">
                      {method.name}
                    </Label>
                    {method.badge && (
                      <Badge variant="secondary" className="text-xs">
                        {method.badge}
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {method.description}
                  </p>
                </div>

                {/* Check Icon */}
                {selectedMethod === method.id && method.available && (
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0" />
                )}
              </div>

              {/* Disabled Overlay */}
              {!method.available && (
                <div className="absolute inset-0 bg-background/50 backdrop-blur-[1px] rounded-lg" />
              )}
            </div>
          ))}
        </div>

        {/* Info Note */}
        <div className="p-3 rounded-lg bg-muted/50 text-xs text-muted-foreground">
          <p>
            💡 <strong>Lưu ý:</strong> Vui lòng kiểm tra kỹ thông tin đơn hàng
            trước khi xác nhận. Đơn hàng sẽ được xử lý ngay sau khi xác nhận
            thành công.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default CheckoutPaymentMethod;
