import { BookOpen, Bot, Command, Frame, PieChart, Settings2, Heart } from "lucide-react";
export const STATUS = {
  empty: {
    label: "Trống",
    value: "empty",
  },
  occupied: {
    label: "Đã thuê",
    value: "occupied",
  },
  late: {
    label: "Trễ đóng",
    value: "late",
  },
  maintenance: {
    label: "Đang bảo trì",
    value: "maintenance",
  },
} as const; 

export const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Tổng quan", 
      value: "overview",
      url: "/",
      icon: Heart,
      isActive: true,
      items: [
        // {
        //   title: "History",
        //   url: "#",
        // },
        // {
        //   title: "Starred",
        //   url: "#",
        // },
        // {
        //   title: "Settings",
        //   url: "#",
        // },
      ],
    },
    {
      title: "Danh sách phòng",
      url: "/room", 
      value: "room",
      icon: Bot,
      items: [
        // {
        //   title: "Genesis",
        //   url: "#",
      ],
    },
    {
      title: "Khách thuê", 
      value: "tenants",
      url: "/tenant",
      icon: BookOpen,
      items: [
        // {
        //   title: "Introduction",
        //   url: "#",
        // },
        // {
        //   title: "Get Started",
        //   url: "#",
        // },
        // {
        //   title: "Tutorials",
        //   url: "#",
        // },
        // {
        //   title: "Changelog",
        //   url: "#",
        // },
      ],
    },
    {
      title: "Hóa đơn / Trữ tiền", 
      value: "bill",
      url: "#",
      icon: Settings2,
      items: [],
    },
    {
      title: "Điện - Nước", 
       valule: "water",
      url: "#",
      icon: Settings2,
      items: [],
    },
    {
      title: "Sự cố / Bảo trì", 
      value:"problem",
      url: "#",
      icon: Settings2,
      items: [],
    },
    {
      title: "Hợp đồng", 
      value:"contract",
      url: "#",
      icon: Settings2,
      items: [],
    },
  ],
  navSecondary: [
    // {
    //   title: "Support",
    //   url: "#",
    //   icon: LifeBuoy,
    // },
    // {
    //   title: "Feedback",
    //   url: "#",
    //   icon: Send,
    // },
  ],
  projects: [
    {
      name: "Cài đặt",
      url: "#",
      icon: Frame,
    },
    {
      name: "Đăng xuất",
      url: "#",
      icon: PieChart,
    },
  ], 
 
}; 
 export const Sex= [
    {
      label: "Nam",
      
      value:"male"
    },
    {
      label: "Nữ",
      
      value:"female"
    }
  ]
export const visibleRoomLimit  = 4;

