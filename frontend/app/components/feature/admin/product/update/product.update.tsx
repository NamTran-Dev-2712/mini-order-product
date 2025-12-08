import { useState, useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams, useNavigate } from "react-router";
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
  Trash2,
} from "lucide-react";
import type { Category } from "~/types/entities/category.types";
import {
  updateProductSchema,
  type UpdateProductFormValues,
} from "~/lib/validation/admin/product/update-product.schema";
import { useCategories } from "~/hooks/react-query/use-category-query";
import { categoryService } from "~/services/category/category.service";
import { productService } from "~/services/product/product.service";
import type { ApiResponseError } from "~/types/global/api.response";
import { getFirstErrorMessage } from "~/common/helpers/get-err-mess.api";
import { generateSlug } from "~/common/helpers/generate-slug.helper";
import { PRODUCT_QUERY_KEY } from "~/hooks/react-query/use-product-query";
import { useQueryClient, useQuery } from "@tanstack/react-query";
import type { GetProductDetailResponse } from "~/services/product/dto/get-product.response";
import ModalDelete from "~/components/common/modal/modal.delete";
import { formatImageUrl } from "~/common/helpers/format.helper";
import { generateFromUrlToImage } from "~/common/helpers/generate-image.helper";

const ProductUpdate = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const productId = parseInt(id || "0");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [uploadedImagePreview, setUploadedImagePreview] = useState<
    string | null
  >(null);
  const [existingImage, setExistingImage] = useState<string>("");
  const [activeTab, setActiveTab] = useState("basic");
  const [selectedParentId, setSelectedParentId] = useState<number | undefined>(
    undefined,
  );
  const [childCategories, setChildCategories] = useState<Category[]>([]);
  const [isLoadingChildren, setIsLoadingChildren] = useState(false);
  const [isSlugManuallyEdited, setIsSlugManuallyEdited] = useState(false);
  const [isImageChanged, setIsImageChanged] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  // Fetch parent categories
  const { data: parentCategoriesData, isLoading: isLoadingParents } =
    useCategories({
      search: "",
      isActive: true,
      isParent: true,
      parentId: undefined,
    });

  // Fetch product details
  const { data: productData, isLoading: isLoadingProduct } = useQuery({
    queryKey: [PRODUCT_QUERY_KEY, productId],
    queryFn: () => productService.getProductById(productId),
    enabled: productId > 0,
  });

  const form = useForm<UpdateProductFormValues>({
    resolver: zodResolver(updateProductSchema),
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

  // Load product data into form
  useEffect(() => {
    if (productData?.success && productData.data) {
      const product = productData.data;
      form.reset({
        name: product.name,
        slug: product.slug,
        description: product.description || "",
        categoryId: product.categoryId,
        price: product.price,
        stockQuantity: product.stockQuantity,
        isActive: product.isActive,
        images: product.image,
      });
      setExistingImage(formatImageUrl(product.image));

      // Set parent category for child category loading
      if (product.parentCategoryId) {
        setSelectedParentId(product.parentCategoryId);
        loadChildCategories(product.parentCategoryId, product.categoryId);
      }
    }
  }, [productData, form]);

  // Load child categories when parent category is set
  const loadChildCategories = async (
    parentId: number,
    currentCategoryId?: number,
  ) => {
    setIsLoadingChildren(true);
    try {
      const response = await categoryService.getCategory({
        search: "",
        isActive: true,
        isParent: false,
        parentId: parentId,
      });

      if (response.success && response.data?.categories) {
        const transformedCategories = response.data.categories.map((cat) => ({
          id: cat.id,
          parentId: cat.parentId,
          name: cat.name,
          slug: cat.slug,
          description: cat.description || undefined,
          isActive: cat.isActive,
          createAt: cat.createdAt,
          updateAt: new Date(),
        }));
        setChildCategories(transformedCategories);

        // Set current category value after child categories are loaded
        if (currentCategoryId) {
          setTimeout(() => {
            form.setValue("categoryId", currentCategoryId);
          }, 0);
        }
      }
    } catch (error) {
      toast.error("Không thể tải danh mục con. Vui lòng thử lại.");
      console.error("Error fetching child categories:", error);
    } finally {
      setIsLoadingChildren(false);
    }
  };

  // Handle name change to auto-generate slug
  const handleNameChange = (value: string) => {
    form.setValue("name", value);
    if (!isSlugManuallyEdited) {
      form.setValue("slug", generateSlug(value));
    }
  };

  // Handle slug change to track manual editing
  const handleSlugChange = (value: string) => {
    form.setValue("slug", value);
    if (!value.trim()) {
      setIsSlugManuallyEdited(false);
    } else {
      setIsSlugManuallyEdited(true);
    }
  };

  // Handle parent category change
  const handleParentCategoryChange = async (parentId: string) => {
    const parentIdNum = parentId ? parseInt(parentId) : undefined;
    setSelectedParentId(parentIdNum);
    setChildCategories([]);
    form.setValue("categoryId", 0);

    if (parentIdNum) {
      await loadChildCategories(parentIdNum);
    }
  };

  // Handle image upload
  const handleImageUpload = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const files = event.target.files;
      if (!files || files.length === 0) return;

      const file = files[0];
      if (file.type.startsWith("image/")) {
        setUploadedImage(file);
        setIsImageChanged(true);
        const reader = new FileReader();
        reader.onload = (e) => {
          const result = e.target?.result as string;
          setUploadedImagePreview(result);
          form.setValue("images", result);
        };
        reader.readAsDataURL(file);
      }
    },
    [form],
  );

  // Remove uploaded image
  const removeImage = () => {
    setUploadedImage(null);
    setUploadedImagePreview(null);
    setIsImageChanged(false);
    form.setValue("images", existingImage);
  };

  // Handle form submission
  const onSubmit = async (values: UpdateProductFormValues) => {
    if (!values.categoryId) {
      toast.error("Vui lòng chọn danh mục con (danh mục cuối cùng)");
      return;
    }

    setIsSubmitting(true);

    try {
      // Create FormData for multipart/form-data
      const data = new FormData();
      data.append("id", productId.toString());
      data.append("name", values.name);
      data.append("slug", values.slug);
      data.append("description", values.description || "");
      data.append("categoryId", values.categoryId.toString());
      data.append("price", values.price.toString());
      data.append("stockQuantity", values.stockQuantity.toString());
      data.append("isActive", values.isActive.toString());
      data.append("isUpdateImage", isImageChanged.toString());

      let imageFile: File | null = null;

      if (isImageChanged && uploadedImage) {
        // Use new uploaded image
        imageFile = uploadedImage;
        console.log("Using new uploaded image:", imageFile.name);
      } else if (existingImage) {
        // Convert existing image URL to File
        imageFile = await generateFromUrlToImage(existingImage);

        // If conversion fails, create a fallback file
        if (!imageFile) {
          console.warn(
            "Failed to convert image URL to File, creating fallback",
          );
          // Create a minimal fallback file to satisfy server requirement
          const fallbackBlob = new Blob([""], { type: "image/jpeg" });
          imageFile = new File([fallbackBlob], "fallback.jpg", {
            type: "image/jpeg",
            lastModified: Date.now(),
          });
          console.log("Created fallback file:", imageFile);
        }
      }

      // Always append image to FormData (server requires it)
      if (imageFile) {
        data.append("image", imageFile);
        console.log(
          "Appended image to FormData:",
          imageFile.name,
          imageFile.size,
        );
      } else {
        console.error("No image file available to append to FormData");
      }

      const response = await productService.updateProduct(data);

      if (response.success) {
        toast.success("Cập nhật sản phẩm thành công!");

        // Invalidate queries to refresh data
        await queryClient.invalidateQueries({
          queryKey: [PRODUCT_QUERY_KEY],
          exact: false,
        });

        navigate("/admin/products");
      } else {
        const errMess = getFirstErrorMessage(response as ApiResponseError);
        toast.error(
          errMess || response.message || "Cập nhật sản phẩm thất bại",
        );
      }
    } catch (error) {
      console.error("Update product error:", error);
      toast.error("Có lỗi xảy ra khi cập nhật sản phẩm. Vui lòng thử lại.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle delete product
  const handleDeleteProduct = async () => {
    if (!productId) return;

    try {
      const response = await productService.deleteProduct(productId);
      if (response.success) {
        toast.success("Xóa sản phẩm thành công!");

        // Invalidate queries to refresh data
        await queryClient.invalidateQueries({
          queryKey: [PRODUCT_QUERY_KEY],
          exact: false,
        });

        navigate("/admin/products");
      } else {
        const errMess = getFirstErrorMessage(response as ApiResponseError);
        toast.error(errMess || response.message || "Xóa sản phẩm thất bại");
      }
    } catch (error) {
      console.error("Delete product error:", error);
      toast.error("Có lỗi xảy ra khi xóa sản phẩm. Vui lòng thử lại.");
    }
  };

  // Format price input
  const formatPrice = (value: string) => {
    const num = value.replace(/[^\d]/g, "");
    return num ? parseInt(num).toString() : "";
  };

  // Loading state
  if (isLoadingProduct) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">
            Đang tải thông tin sản phẩm...
          </p>
        </div>
      </div>
    );
  }

  // Error state
  if (!productData?.success || !productData.data) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
          <h2 className="text-lg font-semibold mb-2">
            Không tìm thấy sản phẩm
          </h2>
          <p className="text-muted-foreground mb-4">
            Sản phẩm bạn đang tìm không tồn tại hoặc đã bị xóa.
          </p>
          <Button onClick={() => navigate("/admin/products")}>
            Quay lại danh sách sản phẩm
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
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
              Cập nhật sản phẩm
            </h1>
            <p className="text-muted-foreground">
              Chỉnh sửa thông tin sản phẩm trong hệ thống
            </p>
          </div>
        </div>
        <Button
          variant="destructive"
          onClick={() => setIsDeleteModalOpen(true)}
          className="gap-2"
        >
          <Trash2 className="h-4 w-4" />
          Xóa sản phẩm
        </Button>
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
                            value={selectedParentId?.toString()}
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
                            value={field.value?.toString()}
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
                  <div className="space-y-4">
                    <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6">
                      <div className="flex flex-col items-center justify-center space-y-2 text-center">
                        <ImageIcon className="h-12 w-12 text-muted-foreground" />
                        <div className="space-y-1">
                          <p className="text-sm font-medium">
                            Tải lên hình ảnh sản phẩm mới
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
                            Chọn ảnh mới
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

                    {/* Current Image */}
                    {existingImage && !isImageChanged && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-medium">
                            Hình ảnh hiện tại
                          </h3>
                          <Badge variant="secondary">Đang sử dụng</Badge>
                        </div>
                        <div className="flex justify-center">
                          <div className="relative group aspect-square max-w-sm rounded-lg border overflow-hidden">
                            <img
                              src={existingImage}
                              alt="Current product image"
                              className="object-cover w-full h-full"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* New Image Preview */}
                    {uploadedImage && isImageChanged && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-medium">Hình ảnh mới</h3>
                          <Badge variant="default">Sẽ cập nhật</Badge>
                        </div>
                        <div className="flex justify-center">
                          <div className="relative group aspect-square max-w-sm rounded-lg border overflow-hidden">
                            <img
                              src={uploadedImagePreview || ""}
                              alt="New product image"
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
              onClick={() => navigate("/admin/products")}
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
                  Cập nhật sản phẩm
                </>
              )}
            </Button>
          </div>
        </form>
      </Form>

      {/* Delete Confirmation Modal */}
      <ModalDelete
        title="sản phẩm"
        itemName={form.getValues("name") || ""}
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onDelete={handleDeleteProduct}
        description="Hành động này không thể hoàn tác. Tất cả dữ liệu liên quan đến sản phẩm này sẽ bị xóa vĩnh viễn."
      />
    </div>
  );
};

export default ProductUpdate;
