import CardList from "@/components/CardList";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Progress } from "@/components/ui/progress";
import { BadgeCheck, Candy, Citrus, Shield } from "lucide-react";
import { Sheet, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import EditUser from "@/components/EditUser";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import AppLineChart from "@/components/AppLineChart";
import { auth, User } from "@clerk/nextjs/server";

const getData = async (id: string): Promise<User | null> => {
  const { getToken } = await auth();
  const token = await getToken();
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_AUTH_SERVICE_URL}/users/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    const data = await res.json();
    return data;
  } catch (err) {
    console.log(err);
    return null
  }
};

const SingleUserPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params
  const data = await getData(id)

  if (!data) {
    return <div>Không tìm thấy người dùng!</div>
  }

  console.log(data)
  return (
    <div className="">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Bảng điều khiển</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/users">Người dùng</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{(data?.firstName + " " + data?.lastName) || data?.username || "-"}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      {/* CONTAINER */}
      <div className="mt-4 flex flex-col xl:flex-row gap-8">
        {/* LEFT */}
        <div className="w-full xl:w-1/3 space-y-6">
          {/* USER BADGES CONTAINER */}
          <div className="bg-primary-foreground p-4 rounded-lg">
            <h1 className="text-xl font-semibold">Danh hiệu thành viên</h1>
            <div className="flex gap-4 mt-4">
              <HoverCard>
                <HoverCardTrigger>
                  <BadgeCheck
                    size={36}
                    className="rounded-full bg-blue-500/30 boder border-blue-500/50 p-2"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Đã xác minh</h1>
                  <p className="text-sm text-muted-foreground">
                    Tài khoản này đã hoàn tất xác minh danh tính.
                  </p>
                </HoverCardContent>
              </HoverCard>
              <HoverCard>
                <HoverCardTrigger>
                  <Shield
                    size={36}
                    className="rounded-full bg-green-800/30 boder border-green-800/50 p-2"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Quản trị viên</h1>
                  <p className="text-sm text-muted-foreground">
                    Có quyền quản lý hệ thống và phê duyệt dữ liệu.
                  </p>
                </HoverCardContent>
              </HoverCard>
              <HoverCard>
                <HoverCardTrigger>
                  <Candy
                    size={36}
                    className="rounded-full bg-yellow-500/30 boder border-yellow-500/50 p-2"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Đóng góp tích cực</h1>
                  <p className="text-sm text-muted-foreground">
                    Thành viên có nhiều đóng góp hữu ích cho cộng đồng.
                  </p>
                </HoverCardContent>
              </HoverCard>
              <HoverCard>
                <HoverCardTrigger>
                  <Citrus
                    size={36}
                    className="rounded-full bg-orange-500/30 boder border-orange-500/50 p-2"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Phổ biến</h1>
                  <p className="text-sm text-muted-foreground">
                    Người dùng nhận được nhiều sự quan tâm từ cộng đồng.
                  </p>
                </HoverCardContent>
              </HoverCard>
            </div>
          </div>
          {/* USER CARD CONTAINER */}
          <div className="bg-primary-foreground p-4 rounded-lg space-y-2">
            <div className="flex items-center gap-2">
              <Avatar className="size-12">
                <AvatarImage src={data.imageUrl} />
                <AvatarFallback>{data?.firstName?.charAt(0) || data?.username?.charAt(0) || "-"}</AvatarFallback>
              </Avatar>
              <h1 className="text-xl font-semibold">{(data?.firstName + " " + data?.lastName) || data?.username || "-"}</h1>
            </div>
            <p className="text-sm text-muted-foreground">
              Đây là trang thông tin chi tiết của người dùng. Bạn có thể theo dõi tiến độ hoàn thiện hồ sơ và lịch sử hoạt động tại đây.
            </p>
          </div>
          {/* INFORMATION CONTAINER */}
          <div className="bg-primary-foreground p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-semibold">Thông tin cá nhân</h1>
              <Sheet>
                <SheetTrigger asChild>
                  <Button>Chỉnh sửa</Button>
                </SheetTrigger>
                <EditUser />
              </Sheet>
            </div>
            <div className="space-y-4 mt-4">
              <div className="flex flex-col gap-2 mb-8">
                <p className="text-sm text-muted-foreground">
                  Độ hoàn thiện hồ sơ
                </p>
                <Progress value={66} />
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold">Họ và tên:</span>
                <span>{(data?.firstName + " " + data?.lastName) || data?.username || "-"}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold">Email:</span>
                <span>{data.emailAddresses[0]?.emailAddress || "-"}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold">Số điện thoại:</span>
                <span>{data.phoneNumbers[0]?.phoneNumber || "-"}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold">Vai trò:</span>
                <span>{String(data.publicMetadata?.role) || "Thành viên"}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold">Trạng thái:</span>
                <span>{data.banned ? "Đã khóa" : "Hoạt động"}</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Ngày tham gia: {new Date(data.createdAt).toLocaleDateString("vi-VN")}
            </p>
          </div>
        </div>
        {/* RIGHT */}
        <div className="w-full xl:w-2/3 space-y-6">
          {/* CHART CONTAINER */}
          <div className="bg-primary-foreground p-4 rounded-lg">
            <h1 className="text-xl font-semibold">Biểu đồ hoạt động</h1>
            <AppLineChart />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleUserPage;