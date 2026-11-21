import media0 from "@/assets/student-media/IMG_0154-poster.jpg.asset.json";
import media1 from "@/assets/student-media/IMG_0154.mp4.asset.json";
import media2 from "@/assets/student-media/IMG_0155.jpg.asset.json";
import media3 from "@/assets/student-media/IMG_0156.jpg.asset.json";
import media4 from "@/assets/student-media/IMG_0158.jpg.asset.json";
import media5 from "@/assets/student-media/IMG_0159.jpg.asset.json";
import media6 from "@/assets/student-media/IMG_0160.jpg.asset.json";
import media7 from "@/assets/student-media/IMG_0161-poster.jpg.asset.json";
import media8 from "@/assets/student-media/IMG_0161.mp4.asset.json";
import media9 from "@/assets/student-media/IMG_0162.jpg.asset.json";
import media10 from "@/assets/student-media/IMG_0165.jpg.asset.json";
import media11 from "@/assets/student-media/IMG_0262.jpg.asset.json";
import media12 from "@/assets/student-media/IMG_0263.jpg.asset.json";
import media13 from "@/assets/student-media/IMG_0306-poster.jpg.asset.json";
import media14 from "@/assets/student-media/IMG_0306.mp4.asset.json";
import media15 from "@/assets/student-media/IMG_0308-poster.jpg.asset.json";
import media16 from "@/assets/student-media/IMG_0308.mp4.asset.json";
import media17 from "@/assets/student-media/IMG_0318-poster.jpg.asset.json";
import media18 from "@/assets/student-media/IMG_0318.mp4.asset.json";
import media19 from "@/assets/student-media/IMG_0319-poster.jpg.asset.json";
import media20 from "@/assets/student-media/IMG_0319.mp4.asset.json";
import media21 from "@/assets/student-media/IMG_0320-poster.jpg.asset.json";
import media22 from "@/assets/student-media/IMG_0320.mp4.asset.json";
import media23 from "@/assets/student-media/IMG_0321-poster.jpg.asset.json";
import media24 from "@/assets/student-media/IMG_0321.mp4.asset.json";
import media25 from "@/assets/student-media/IMG_0326.jpg.asset.json";
import media26 from "@/assets/student-media/IMG_0337-poster.jpg.asset.json";
import media27 from "@/assets/student-media/IMG_0337.mp4.asset.json";
import media28 from "@/assets/student-media/IMG_0341-poster.jpg.asset.json";
import media29 from "@/assets/student-media/IMG_0341.mp4.asset.json";
import photo0168 from "@/assets/student-media/IMG_0168.jpg.asset.json";
import photo0169 from "@/assets/student-media/IMG_0169.jpg.asset.json";
import photo0170 from "@/assets/student-media/IMG_0170.jpg.asset.json";
import photo0126 from "@/assets/student-media/IMG_0126.jpg.asset.json";
import photo0325 from "@/assets/student-media/IMG_0325.jpg.asset.json";
import photo0327 from "@/assets/student-media/IMG_0327.jpg.asset.json";
import photo0328 from "@/assets/student-media/IMG_0328.jpg.asset.json";
import photo0330 from "@/assets/student-media/IMG_0330.jpg.asset.json";
import photo0329 from "@/assets/student-media/IMG_0329.jpg.asset.json";
import photo0333 from "@/assets/student-media/IMG_0333.jpg.asset.json";

export type StudentMedia = { id: string; title: string; category: string; description: string; image: string; src?: string };
export const studentCookingVideos: StudentMedia[] = [
  { id: "IMG_0154", title: "Pizza finishing", category: "Baking", description: "Finishing a freshly baked pizza", src: media1.url, image: media0.url },
  { id: "IMG_0161", title: "Pizza presentation", category: "Plating", description: "Presenting a finished pizza", src: media8.url, image: media7.url },
  { id: "IMG_0306", title: "Around the kitchen", category: "Cooking", description: "Academy kitchen activity", src: media14.url, image: media13.url },
  { id: "IMG_0308", title: "At the pizza oven", category: "Baking", description: "Working at the pizza oven", src: media16.url, image: media15.url },
  { id: "IMG_0318", title: "Hands-on cooking", category: "Cooking", description: "Practical kitchen preparation", src: media18.url, image: media17.url },
  { id: "IMG_0319", title: "Learning together", category: "Cooking", description: "Chef-led practical training", src: media20.url, image: media19.url },
  { id: "IMG_0320", title: "Cooking in practice", category: "Cooking", description: "Preparing food at the workstation", src: media22.url, image: media21.url },
  { id: "IMG_0321", title: "Kitchen teamwork", category: "Cooking", description: "Hands-on kitchen teamwork", src: media24.url, image: media23.url },
  { id: "IMG_0337", title: "Fresh from the oven", category: "Baking", description: "Preparing a freshly baked pizza", src: media27.url, image: media26.url },
  { id: "IMG_0341", title: "Oven-side practice", category: "Baking", description: "Pizza oven practice", src: media29.url, image: media28.url },
];
export const studentPhotos: StudentMedia[] = [
  { id: "IMG_0155", title: "Academy pizza presentation", category: "Plating", image: media2.url, description: "Bangladesh Chef Academy" },
  { id: "IMG_0156", title: "Academy pizza presentation", category: "Plating", image: media3.url, description: "Bangladesh Chef Academy" },
  { id: "IMG_0158", title: "Academy pizza presentation", category: "Plating", image: media4.url, description: "Bangladesh Chef Academy" },
  { id: "IMG_0159", title: "Academy pizza presentation", category: "Plating", image: media5.url, description: "Bangladesh Chef Academy" },
  { id: "IMG_0160", title: "Academy pizza presentation", category: "Plating", image: media6.url, description: "Bangladesh Chef Academy" },
  { id: "IMG_0162", title: "Academy pizza presentation", category: "Plating", image: media9.url, description: "Bangladesh Chef Academy" },
  { id: "IMG_0165", title: "Academy pizza presentation", category: "Plating", image: media10.url, description: "Bangladesh Chef Academy" },
  { id: "IMG_0262", title: "Chef-led classroom training", category: "Cooking", image: media11.url, description: "Bangladesh Chef Academy" },
  { id: "IMG_0263", title: "Chef-led classroom training", category: "Cooking", image: media12.url, description: "Bangladesh Chef Academy" },
  { id: "IMG_0326", title: "Chef-led classroom training", category: "Cooking", image: media25.url, description: "Bangladesh Chef Academy" },
  { id: "IMG_0168", title: "Pizza presentation", category: "Plating", image: photo0168.url, description: "Chef presenting freshly prepared pizzas" },
  { id: "IMG_0169", title: "At the pizza workstation", category: "Plating", image: photo0169.url, description: "Pizza presentation at the workstation" },
  { id: "IMG_0170", title: "Freshly prepared pizza", category: "Plating", image: photo0170.url, description: "Chef with finished pizzas" },
  { id: "IMG_0126", title: "Meet the chef", category: "Cooking", image: photo0126.url, description: "Chef in the academy kitchen" },
  { id: "IMG_0325", title: "Learning together", category: "Cooking", image: photo0325.url, description: "Academy learners in a classroom session" },
  { id: "IMG_0327", title: "Chef-led lesson", category: "Cooking", image: photo0327.url, description: "Classroom instruction beside the whiteboard" },
  { id: "IMG_0328", title: "Classroom discussion", category: "Cooking", image: photo0328.url, description: "Learners taking part in a classroom session" },
  { id: "IMG_0330", title: "Sharing kitchen knowledge", category: "Cooking", image: photo0330.url, description: "Chefs discussing a lesson at the whiteboard" },
  { id: "IMG_0329", title: "Academy classroom", category: "Cooking", image: photo0329.url, description: "Students attending a chef-led lesson" },
  { id: "IMG_0333", title: "Practical kitchen guidance", category: "Cooking", image: photo0333.url, description: "Chef discussing practical preparation with learners" },
];
