import { useState, useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Textarea } from "~/components/ui/textarea";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { Switch } from "~/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs";
import { Badge } from "~/components/ui/badge";
import { Separator } from "~/components/ui/separator";
import { toast } from "sonner";
import {
  ArrowLeft,
  Upload,
  X,
  Save,
  Package,
  Image as ImageIcon,
  DollarSign,
  Box,
  Tag,
  FileText,
  Power,
  AlertCircle,
} from "lucide-react";
import type { Category } from "~/types/entities/category.types";
import { useNavigate } from "react-router";
import {
  createProductSchema,
  type ProductFormValues,
} from "~/lib/validation/admin/product/create-product.schema";
import { useCategories } from "~/hooks/react-query/use-category-query";
import { categoryService } from "~/services/category/category.service";
import { productService } from "~/services/product/product.service";
import type { ApiResponseError } from "~/types/global/api.response";
import { getFirstErrorMessage } from "~/common/helpers/get-err-mess.api";
import { generateSlug } from "~/common/helpers/generate-slug.helper";
import { PRODUCT_QUERY_KEY } from "~/hooks/react-query/use-product-query";
import { useQueryClient } from "@tanstack/react-query";

const ProductCreate = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [uploadedImagePreview, setUploadedImagePreview] = useState<
    string | null
  >(null);
  const [activeTab, setActiveTab] = useState("basic");
  const [selectedParentId, setSelectedParentId] = useState<number | undefined>(
    undefined,
  );
  const [childCategories, setChildCategories] = useState<Category[]>([]);
  const [isLoadingChildren, setIsLoadingChildren] = useState(false);
  const [isSlugManuallyEdited, setIsSlugManuallyEdited] = useState(false);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Fetch parent categories
  const { data: parentCategoriesData, isLoading: isLoadingParents } =
    useCategories({
      search: "",
      isActive: true,
      isParent: true, // Get only parent categories
      parentId: undefined,
    });

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(createProductSchema),
    defaultValues: {
      name: "",
      slug: "",
      description: "",
      categoryId: undefined,
      price: 0,
      stockQuantity: 0,
      isActive: true,
      images: "",
    },
  });

  // Handle name change to auto-generate slug
  const handleNameChange = (value: string) => {
    form.setValue("name", value);

    // Only auto-generate slug if user hasn't manually edited it
    if (!isSlugManuallyEdited) {
      form.setValue("slug", generateSlug(value));
    }
  };

  // Handle slug change to track manual editing
  const handleSlugChange = (value: string) => {
    form.setValue("slug", value);
    // If user clears the slug field, reset the manual edit flag
    if (!value.trim()) {
      setIsSlugManuallyEdited(false);
    } else {
      setIsSlugManuallyEdited(true);
    }
  };

  // Handle parent category change
  const handleParentCategoryChange = async (parentId: string) => {
    const parentIdNum = parseInt(parentId);
    setSelectedParentId(parentIdNum);

    // Reset child category and form value
    setChildCategories([]);
    form.setValue("categoryId", undefined);

    if (parentIdNum) {
      setIsLoadingChildren(true);
      try {
        const response = await categoryService.getCategory({
          search: "",
          isActive: true,
          isParent: false,
          parentId: parentIdNum || undefined,
        });

        if (response.success && response.data?.categories) {
          // Transform CategoryResponse to Category type
          const transformedCategories = response.data.categories.map((cat) => ({
            id: cat.id,
            parentId: cat.parentId,
            name: cat.name,
            slug: cat.slug,
            description: cat.description || undefined,
            isActive: cat.isActive,
            createAt: cat.createdAt,
            updateAt: new Date(), // Add current date as updateAt
          }));
          setChildCategories(transformedCategories);

          // If no child categories, show error
          if (response.data.categories.length === 0) {
            toast.error(
              "Danh mục này không có danh mục con. Vui lòng chọn danh mục khác.",
            );
          }
        }
      } catch (error) {
        toast.error("Không thể tải danh mục con. Vui lòng thử lại.");
        console.error("Error fetching child categories:", error);
      } finally {
        setIsLoadingChildren(false);
      }
    }
  };

  // Handle image upload
  const handleImageUpload = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const files = event.target.files;
      if (!files || files.length === 0) return;

      const file = files[0]; // Only take the first file
      if (file.type.startsWith("image/")) {
        setUploadedImage(file);
        const reader = new FileReader();
        reader.onload = (e) => {
          const result = e.target?.result as string;
          setUploadedImagePreview(result);
          // Update form value
          form.setValue("images", result);
        };
        reader.readAsDataURL(file);
      }
    },
    [],
  );

  // Remove uploaded image
  const removeImage = () => {
    setUploadedImage(null);
    setUploadedImagePreview(null);
    form.setValue("images", "");
  };

  // Handle form submission
  const onSubmit = async (values: ProductFormValues) => {
    setIsSubmitting(true);

    try {
      // Validate that categoryId is selected
      if (!values.categoryId) {
        toast.error("Vui lòng chọn danh mục con (danh mục cuối cùng)");
        setIsSubmitting(false);
        return;
      }

      // Transform form data to CreateProductRequest format
      const data = new FormData();
      console.log(values);
      data.append("name", values.name);
      data.append("description", values.description || "");
      data.append("categoryId", values.categoryId.toString());
      data.append("price", values.price.toString());
      data.append("stockQuantity", values.stockQuantity.toString());
      data.append("isActive", values.isActive.toString());

      // Only append image if it exists
      if (uploadedImage) {
        data.append("image", uploadedImage);
      }

      // const productData: CreateProductRequest = {
      //   name: values.name,
      //   description: values.description || "",
      //   categoryId: values.categoryId,
      //   price: values.price,
      //   stockQuantity: values.stockQuantity,
      //   isActive: values.isActive,
      //   image: uploadedImage,
      // };

      // Call real API service
      const response = await productService.createProduct(data);

      if (response.success) {
        toast.success("Tạo sản phẩm thành công!");

        // Reset form
        form.reset();
        setUploadedImage(null);
        setSelectedParentId(undefined);
        setChildCategories([]);

        // Invalidate queries first to trigger refetch
        await queryClient.invalidateQueries({
          queryKey: [PRODUCT_QUERY_KEY],
          exact: false,
        });

        // Navigate back to product list
        navigate("/admin/products");
      } else {
        const errMess = getFirstErrorMessage(response as ApiResponseError);
        toast.error(errMess || response.message || "Tạo sản phẩm thất bại");
      }
    } catch (error) {
      console.error("Create product error:", error);
      toast.error("Có lỗi xảy ra khi tạo sản phẩm. Vui lòng thử lại.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Format price input
  const formatPrice = (value: string) => {
    const num = value.replace(/[^\d]/g, "");
    return num ? parseInt(num).toString() : "";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="sm"
          className="gap-2"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="h-4 w-4" />
          Quay lại
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Tạo sản phẩm mới
          </h1>
          <p className="text-muted-foreground">
            Thêm sản phẩm mới vào hệ thống quản lý
          </p>
        </div>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="space-y-6"
          >
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="basic" className="gap-2">
                <Package className="h-4 w-4" />
                Thông tin cơ bản
              </TabsTrigger>
              <TabsTrigger value="inventory" className="gap-2">
                <Box className="h-4 w-4" />
                Tồn kho & Giá
              </TabsTrigger>
              <TabsTrigger value="media" className="gap-2">
                <ImageIcon className="h-4 w-4" />
                Hình ảnh
              </TabsTrigger>
            </TabsList>

            {/* Basic Information Tab */}
            <TabsContent value="basic" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5" />
                    Thông tin cơ bản
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Tên sản phẩm *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Nhập tên sản phẩm"
                              {...field}
                              onChange={(e) => handleNameChange(e.target.value)}
                            />
                          </FormControl>
                          <FormDescription>
                            Tên sản phẩm sẽ hiển thị trên trang web
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="slug"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Slug *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="ten-san-pham"
                              {...field}
                              onChange={(e) => handleSlugChange(e.target.value)}
                            />
                          </FormControl>
                          <FormDescription>
                            URL thân thiện cho SEO (tự động tạo từ tên, có thể
                            chỉnh sửa)
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Parent Category Selection */}
                  <div className="grid gap-6 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="categoryId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Danh mục cha *</FormLabel>
                          <Select
                            onValueChange={handleParentCategoryChange}
                            disabled={isLoadingParents}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Chọn danh mục cha" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {parentCategoriesData?.categories
                                ?.filter((cat) => cat.isActive)
                                .map((category) => (
                                  <SelectItem
                                    key={category.id}
                                    value={category.id.toString()}
                                  >
                                    {category.name}
                                  </SelectItem>
                                ))}
                            </SelectContent>
                          </Select>
                          <FormDescription>
                            Chọn danh mục cha để hiển thị danh mục con
                          </FormDescription>
                        </FormItem>
                      )}
                    />

                    {/* Child Category Selection */}
                    <FormField
                      control={form.control}
                      name="categoryId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Danh mục con *</FormLabel>
                          <Select
                            onValueChange={(value) =>
                              field.onChange(parseInt(value))
                            }
                            disabled={!selectedParentId || isLoadingChildren}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Chọn danh mục con" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {childCategories.map((category) => (
                                <SelectItem
                                  key={category.id}
                                  value={category.id.toString()}
                                >
                                  {category.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormDescription>
                            {selectedParentId &&
                              childCategories.length === 0 &&
                              !isLoadingChildren && (
                                <div className="flex items-center gap-2 text-destructive">
                                  <AlertCircle className="h-4 w-4" />
                                  <span className="text-sm">
                                    Danh mục cha này không có danh mục con
                                  </span>
                                </div>
                              )}
                            {isLoadingChildren && (
                              <span className="text-sm text-muted-foreground">
                                Đang tải danh mục con...
                              </span>
                            )}
                            {!selectedParentId && (
                              <span className="text-sm text-muted-foreground">
                                Vui lòng chọn danh mục cha trước
                              </span>
                            )}
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Mô tả sản phẩm</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Nhập mô tả chi tiết về sản phẩm..."
                            className="min-h-[120px]"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Mô tả chi tiết sẽ giúp khách hàng hiểu rõ hơn về sản
                          phẩm
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="isActive"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <FormLabel className="text-base">
                            Trạng thái sản phẩm
                          </FormLabel>
                          <FormDescription>
                            Bật để sản phẩm hiển thị trên trang web
                          </FormDescription>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            {/* Inventory & Pricing Tab */}
            <TabsContent value="inventory" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    Giá & Tồn kho
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="price"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Giá sản phẩm (VNĐ) *</FormLabel>
                          <FormControl>
                            <Input
                              type="text"
                              placeholder="0"
                              value={
                                field.value
                                  ? field.value.toLocaleString("vi-VN")
                                  : ""
                              }
                              onChange={(e) => {
                                const numValue = parseInt(
                                  formatPrice(e.target.value),
                                );
                                field.onChange(isNaN(numValue) ? 0 : numValue);
                              }}
                            />
                          </FormControl>
                          <FormDescription>
                            Giá bán của sản phẩm
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="stockQuantity"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Số lượng tồn kho *</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="0"
                              min="0"
                              {...field}
                              onChange={(e) =>
                                field.onChange(parseInt(e.target.value) || 0)
                              }
                            />
                          </FormControl>
                          <FormDescription>
                            Số lượng sản phẩm có sẵn
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Separator />

                  {/* Stock Status Preview */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">
                      Xem trước trạng thái tồn kho
                    </h3>
                    <div className="grid gap-4 md:grid-cols-3">
                      <Card className="p-4">
                        <div className="flex items-center gap-2">
                          <Package className="h-4 w-4 text-green-600" />
                          <span className="text-sm font-medium">Còn hàng</span>
                        </div>
                        <p className="text-2xl font-bold text-green-600">
                          {form.watch("stockQuantity") > 0
                            ? form.watch("stockQuantity")
                            : 0}
                        </p>
                      </Card>
                      <Card className="p-4">
                        <div className="flex items-center gap-2">
                          <DollarSign className="h-4 w-4 text-blue-600" />
                          <span className="text-sm font-medium">
                            Giá trị tồn kho
                          </span>
                        </div>
                        <p className="text-2xl font-bold text-blue-600">
                          {new Intl.NumberFormat("vi-VN", {
                            style: "currency",
                            currency: "VND",
                          }).format(
                            (form.watch("price") || 0) *
                              (form.watch("stockQuantity") || 0),
                          )}
                        </p>
                      </Card>
                      <Card className="p-4">
                        <div className="flex items-center gap-2">
                          <Tag className="h-4 w-4 text-purple-600" />
                          <span className="text-sm font-medium">Giá bán</span>
                        </div>
                        <p className="text-2xl font-bold text-purple-600">
                          {new Intl.NumberFormat("vi-VN", {
                            style: "currency",
                            currency: "VND",
                          }).format(form.watch("price") || 0)}
                        </p>
                      </Card>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Media Tab */}
            <TabsContent value="media" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ImageIcon className="h-5 w-5" />
                    Hình ảnh sản phẩm
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Image Upload Area */}
                  <div className="space-y-4">
                    <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6">
                      <div className="flex flex-col items-center justify-center space-y-2 text-center">
                        <ImageIcon className="h-12 w-12 text-muted-foreground" />
                        <div className="space-y-1">
                          <p className="text-sm font-medium">
                            Tải lên hình ảnh sản phẩm
                          </p>
                          <p className="text-xs text-muted-foreground">
                            PNG, JPG, GIF tối đa 10MB
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() =>
                              document.getElementById("image-upload")?.click()
                            }
                            className="gap-2"
                          >
                            <Upload className="h-4 w-4" />
                            Chọn ảnh
                          </Button>
                        </div>
                        <input
                          id="image-upload"
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handleImageUpload}
                        />
                      </div>
                    </div>

                    {/* Uploaded Image Preview */}
                    {uploadedImage && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-medium">
                            Hình ảnh đã tải lên
                          </h3>
                          <Badge variant="secondary">1 ảnh</Badge>
                        </div>
                        <div className="flex justify-center">
                          <div className="relative group aspect-square max-w-sm rounded-lg border overflow-hidden">
                            <img
                              src={uploadedImagePreview || ""}
                              alt="Product image"
                              className="object-cover w-full h-full"
                            />
                            <Button
                              type="button"
                              variant="destructive"
                              size="sm"
                              className="absolute top-2 right-2 h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                              onClick={removeImage}
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Image Guidelines */}
                  <div className="space-y-3 rounded-lg border p-4 bg-muted/50">
                    <h4 className="text-sm font-medium">
                      Hướng dẫn tải lên hình ảnh
                    </h4>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      <li>• Định dạng: PNG, JPG, JPEG, GIF</li>
                      <li>• Kích thước tối thiểu: 300x300px</li>
                      <li>• Kích thước tối đa: 2000x2000px</li>
                      <li>• Dung lượng tối đa: 10MB</li>
                      <li>• Chỉ tải lên 1 ảnh cho sản phẩm</li>
                      <li>• Nên tải lên ảnh sản phẩm trên nền trắng</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                form.reset();
                setIsSlugManuallyEdited(false);
              }}
              disabled={isSubmitting}
            >
              <X className="mr-2 h-4 w-4" />
              Hủy
            </Button>
            <Button type="submit" disabled={isSubmitting} className="gap-2">
              {isSubmitting ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  Đang lưu...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  Tạo sản phẩm
                </>
              )}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default ProductCreate;
