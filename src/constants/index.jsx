import { BotMessageSquare } from "lucide-react";
import { BatteryCharging } from "lucide-react";
import { Fingerprint } from "lucide-react";
import { ShieldHalf } from "lucide-react";
import { PlugZap } from "lucide-react";
import { GlobeLock } from "lucide-react";
import building from "../assets/building.png";
import logo1 from "../assets/PartnerLogo/logo1.png";
import logo2 from "../assets/PartnerLogo/logo2.png";
import logo3 from "../assets/PartnerLogo/logo3.png";
import b1_img1 from "../assets/Projects/Project1/img1.png";
import b1_img2 from "../assets/Projects/Project1/img2.png";
import b1_img3 from "../assets/Projects/Project1/img3.png";
import b2_img1 from "../assets/Projects/Project2/img1.png";
import b2_img2 from "../assets/Projects/Project2/img2.png";
import b2_img3 from "../assets/Projects/Project2/img3.png";
import b3_img1 from "../assets/Projects/Project3/img1.png";
import b3_img2 from "../assets/Projects/Project3/img2.png";
import b3_img3 from "../assets/Projects/Project3/img3.png";
// import user1 from "../assets/profile-pictures/user1.jpg";
// import user2 from "../assets/profile-pictures/user2.jpg";
// import user3 from "../assets/profile-pictures/user3.jpg";
// import user4 from "../assets/profile-pictures/user4.jpg";
// import user5 from "../assets/profile-pictures/user5.jpg";
// import user6 from "../assets/profile-pictures/user6.jpg";

export const navItems = [
  { label_vn: "Trang Chủ", href: "#" },
  { label_vn: "Giới thiệu", href: "#" },
  { label_vn: "Dịch vụ", href: "#" },
  { label_vn: "Dự án", href: "#" },
  { label_vn: "Báo giá", href: "#" },
  { label_vn: "Tin tức", href: "#" },
  { label_vn: "Liên hệ", href: "#" },
];

// export const testimonials = [
//   {
//     user: "John Doe",
//     company: "Stellar Solutions",
//     image: user1,
//     text: "I am extremely satisfied with the services provided. The team was responsive, professional, and delivered results beyond my expectations.",
//   },
//   {
//     user: "Jane Smith",
//     company: "Blue Horizon Technologies",
//     image: user2,
//     text: "I couldn't be happier with the outcome of our project. The team's creativity and problem-solving skills were instrumental in bringing our vision to life",
//   },
//   {
//     user: "David Johnson",
//     company: "Quantum Innovations",
//     image: user3,
//     text: "Working with this company was a pleasure. Their attention to detail and commitment to excellence are commendable. I would highly recommend them to anyone looking for top-notch service.",
//   },
//   {
//     user: "Ronee Brown",
//     company: "Fusion Dynamics",
//     image: user4,
//     text: "Working with the team at XYZ Company was a game-changer for our project. Their attention to detail and innovative solutions helped us achieve our goals faster than we thought possible. We are grateful for their expertise and professionalism!",
//   },
//   {
//     user: "Michael Wilson",
//     company: "Visionary Creations",
//     image: user5,
//     text: "I am amazed by the level of professionalism and dedication shown by the team. They were able to exceed our expectations and deliver outstanding results.",
//   },
//   {
//     user: "Emily Davis",
//     company: "Synergy Systems",
//     image: user6,
//     text: "The team went above and beyond to ensure our project was a success. Their expertise and dedication are unmatched. I look forward to working with them again in the future.",
//   },
// ];

export const features = [
  {
    icon: <BotMessageSquare />,
    text: "Tư vấn và Thiết kế ",
    description:
      "Tư vấn lập quy hoạch xây dựng, thiết kế kiến trúc cho nhà ở, công trình công nghiệp, và các khu vực đô thị",
  },
  {
    icon: <Fingerprint />,
    text: "Thiết kế Kết cấu và Hạ tầng",
    description:
      "Tư vấn thiết kế kết cấu, nền móng, công trình trường học, nhà xưởng.",
  },
  {
    icon: <ShieldHalf />,
    text: "Thi công Xây dựng",
    description:
      "Thực hiện hoạt động xây dựng nhà ở, nhà làm việc, nhà kho, và các công trình công ích, dân dụng.",
  },
  {
    icon: <BatteryCharging />,
    text: "Lắp đặt Hệ thống",
    description:
      "Lắp đặt hệ thống điện, nước, hệ thống sưởi, điều hòa không khí và hệ thống cơ khí. ",
  },
  {
    icon: <PlugZap />,
    text: "Quản lý Dự án",
    description:
      "Quản lý chung toàn bộ quy trình từ lập kế hoạch, giám sát tiến độ, đến bàn giao và đưa công trình vào khai thác.",
  },
  {
    icon: <GlobeLock />,
    text: "Phát triển Dự án",
    description:
      "Thực hiện các hoạt động phát triển dự án bất động sản, từ tài chính, kỹ thuật đến vật chất. ",
  },
];

export const checklistItems = [
  {
    title: "1. Giai đoạn chuẩn bị trước thi công",
    description:
      "Tiếp nhận & phân tích hồ sơ, Khảo sát hiện trạng, Lập biện pháp thi công, Xin phép thi công",
  },
  {
    title: "2. Giai đoạn huy động và chuẩn bị mặt bằng",
    description:
      "Tiếp nhận & bàn giao mặt bằng, Lập lán trại, kho bãi, Huy động máy móc, thiết bị, nhân lực, Tập kết vật liệu",
  },
  {
    title: "3. Giai đoạn thi công chính",
    description:
      "Phần ngầm & móng, Phần thân công trình, Phần hoàn thiện, Hạ tầng kỹ thuật & cảnh quan",
  },
  {
    title: "4. Giai đoạn giám sát & nghiệm thu từng phần",
    description:
      "Tự kiểm tra nội bộ, Giám sát kỹ thuật, Nghiệm thu từng hạng mục, Thí nghiệm – kiểm định chất lượng",
  },
  {
    title: "5. Giai đoạn nghiệm thu & bàn giao",
    description:
      "Hoàn thiện hồ sơ hoàn công, Nghiệm thu tổng thể, Bàn giao công trình, Lập biên bản bàn giao, quyết toán hợp đồng.",
  },
  {
    title: "6. Giai đoạn bảo hành & bảo trì",
    description:
      "Thực hiện nghĩa vụ bảo hành công trình theo hợp đồng, bảo trì định kỳ",
  },
];

export const projectList = [
  {
    title: "Dự án chung cư vĩnh lộc A",
    price: "45000000000",
    address: "208 Vĩnh Lộc A, Bình Tân, TP.Hồ Chí Minh",
    rate: 5,
    startDate: "20/10/2018",
    endDate: "20/10/2021",
    img: [
      {
        id: 1,
        url: b1_img1,
      },
      {
        id: 2,
        url: b1_img2,
      },
      {
        id: 3,
        url: b1_img3,
      },
    ],
    partner: [
      {
        id: 1,
        name: "công ty vật liệu xây dựng Thanh Long",
        logo: logo1,
      },
      {
        id: 1,
        name: "công ty thiết bị nội thất An Nam",
        logo: logo2,
      },
    ],
  },
  {
    title: "Nhà xưởng dệt Dana",
    price: "22000000000",
    address: "208 Vĩnh Lộc A, Bình Tân, TP.Hồ Chí Minh",
    rate: 5,
    startDate: "20/10/2018",
    endDate: "20/10/2021",
    img: [
      {
        id: 1,
        url: b2_img1,
      },
      {
        id: 2,
        url: b2_img2,
      },
      {
        id: 3,
        url: b2_img3,
      },
    ],
    partner: [
      {
        id: 1,
        name: "công ty vật liệu xây dựng Thanh Long",
        logo: logo1,
      },
      {
        id: 1,
        name: "công ty thiết bị nội thất An Nam",
        logo: logo2,
      },
    ],
  },
  {
    title:
      "Nâng cấp nội ngoại thất và trang thiết bị phòng học trường Nguyễn Bá Phát",
    price: "500000000",
    address: "208 Vĩnh Lộc A, Bình Tân, TP.Hồ Chí Minh",
    rate: 5,
    startDate: "20/10/2018",
    endDate: "20/10/2021",
    img: [
      {
        id: 1,
        url: b3_img1,
      },
      {
        id: 2,
        url: b3_img2,
      },
      {
        id: 3,
        url: b3_img3,
      },
    ],
    partner: [
      {
        id: 1,
        name: "công ty vật liệu xây dựng Thanh Long",
        logo: logo1,
      },
      {
        id: 1,
        name: "công ty thiết bị nội thất An Nam",
        logo: logo2,
      },
    ],
  },
];

export const resourcesLinks = [
  { href: "#", text: "Getting Started" },
  { href: "#", text: "Documentation" },
  { href: "#", text: "Tutorials" },
  { href: "#", text: "API Reference" },
  { href: "#", text: "Community Forums" },
];

export const platformLinks = [
  { href: "#", text: "Features" },
  { href: "#", text: "Supported Devices" },
  { href: "#", text: "System Requirements" },
  { href: "#", text: "Downloads" },
  { href: "#", text: "Release Notes" },
];

export const communityLinks = [
  { href: "#", text: "Events" },
  { href: "#", text: "Meetups" },
  { href: "#", text: "Conferences" },
  { href: "#", text: "Hackathons" },
  { href: "#", text: "Jobs" },
];
export const formatter = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
});

export const FormatMoneyText = (money) => {
  if(money > 1000000 && money < 1000000000){
    return money = (money / 1000000) + " Triệu"
  }
  
  if (money > 1000000000) {
    return money = money / 1000000000 + " Tỷ";
  }
};
