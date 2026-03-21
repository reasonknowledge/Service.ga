// export interface PropsComons {
//   name: string;
//   gender: "F" | "M";
//   description: string;
//   photo: string;
//   price: string;
//   disponibility: string;
//   city: string;
//   wilaya: string;
//   rating: string;
//   telephone: string;
//   email: string;
//   category: "electrician" | "plumber" | "painter" | "gardener" | "cleaner" | "driver" | "nanny" | "other";
// }


export interface PropsComons {
  name?: string;
  gender?: "F" | "M";
  description?: string;
  photo?: string;
  price?: string;
  disponibility?: string;
  city?: string;
  wilaya?: string;
  rating?: string;
  telephone?: string;
  email?: string;
  category?: "electrician" | "plumber" | "painter" | "gardener" | "cleaner" | "driver" | "nanny" | "other";
  portfolio?: string[];
}