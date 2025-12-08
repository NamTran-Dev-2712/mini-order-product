import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import { Badge } from "~/components/ui/badge";
import { Separator } from "~/components/ui/separator";
import { Star, ThumbsUp } from "lucide-react";
import { Button } from "~/components/ui/button";

interface ProductReviewProps {
  productId: number;
}

// Fake review data
const FAKE_REVIEWS = [
  {
    id: 1,
    userName: "Nguyễn Văn An",
    userAvatar: "",
    rating: 5,
    date: "15/11/2024",
    verified: true,
    comment:
      "Sản phẩm rất tốt, chất lượng như mô tả. Giao hàng nhanh, đóng gói cẩn thận. Tôi rất hài lòng với sản phẩm này!",
    helpful: 24,
  },
  {
    id: 2,
    userName: "Trần Thị Bình",
    userAvatar: "",
    rating: 4,
    date: "10/11/2024",
    verified: true,
    comment:
      "Sản phẩm đẹp, đúng như hình ảnh. Tuy nhiên giao hàng hơi chậm so với dự kiến. Nhưng nhìn chung vẫn ok.",
    helpful: 12,
  },
  {
    id: 3,
    userName: "Lê Minh Cường",
    userAvatar: "",
    rating: 5,
    date: "05/11/2024",
    verified: true,
    comment:
      "Tuyệt vời! Đây là lần thứ 2 tôi mua sản phẩm này. Chất lượng tốt, giá cả hợp lý. Sẽ tiếp tục ủng hộ shop.",
    helpful: 18,
  },
  {
    id: 4,
    userName: "Phạm Thu Hương",
    userAvatar: "",
    rating: 5,
    date: "28/10/2024",
    verified: false,
    comment:
      "Sản phẩm tốt, đóng gói cẩn thận. Shipper thân thiện. Giá hơi cao nhưng xứng đáng với chất lượng.",
    helpful: 8,
  },
  {
    id: 5,
    userName: "Hoàng Anh Tuấn",
    userAvatar: "",
    rating: 4,
    date: "20/10/2024",
    verified: true,
    comment:
      "Chất lượng khá tốt, giá cả phải chăng. Dùng được 2 tuần rồi vẫn ok. Recommend cho mọi người!",
    helpful: 15,
  },
];

const ProductReview = ({ productId }: ProductReviewProps) => {
  // Calculate statistics
  const totalReviews = FAKE_REVIEWS.length;
  const averageRating = (
    FAKE_REVIEWS.reduce((sum, review) => sum + review.rating, 0) / totalReviews
  ).toFixed(1);

  const ratingDistribution = [5, 4, 3, 2, 1].map((star) => {
    const count = FAKE_REVIEWS.filter((r) => r.rating === star).length;
    const percentage = (count / totalReviews) * 100;
    return { star, count, percentage };
  });

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${
              star <= rating
                ? "fill-yellow-400 text-yellow-400"
                : "text-muted-foreground/30"
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Rating Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Đánh giá sản phẩm</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Average Rating */}
            <div className="flex flex-col items-center justify-center space-y-2 p-6 bg-muted/50 rounded-lg">
              <div className="text-5xl font-bold text-primary">
                {averageRating}
              </div>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-6 w-6 ${
                      star <= Math.round(parseFloat(averageRating))
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-muted-foreground/30"
                    }`}
                  />
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                {totalReviews} đánh giá
              </p>
            </div>

            {/* Rating Distribution */}
            <div className="space-y-3">
              {ratingDistribution.map(({ star, count, percentage }) => (
                <div key={star} className="flex items-center gap-3">
                  <div className="flex items-center gap-1 w-16">
                    <span className="text-sm font-medium">{star}</span>
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  </div>
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-yellow-400 transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-muted-foreground w-12 text-right">
                    {count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reviews List */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold">
          Nhận xét từ khách hàng ({totalReviews})
        </h3>

        <div className="space-y-4">
          {FAKE_REVIEWS.map((review) => (
            <Card key={review.id}>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* User Info */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={review.userAvatar} />
                        <AvatarFallback>
                          {review.userName.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-medium">{review.userName}</p>
                          {review.verified && (
                            <Badge
                              variant="outline"
                              className="text-xs bg-green-500/10 text-green-700 border-green-600"
                            >
                              Đã mua hàng
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {review.date}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Rating */}
                  {renderStars(review.rating)}

                  {/* Comment */}
                  <p className="text-muted-foreground">{review.comment}</p>

                  <Separator />

                  {/* Helpful Button */}
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" className="gap-2">
                      <ThumbsUp className="h-4 w-4" />
                      <span className="text-sm">
                        Hữu ích ({review.helpful})
                      </span>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductReview;
