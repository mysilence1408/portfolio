import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${process.env.NEXT_PUBLIC_BASE_URL}`,
    },
    {
      url: `${process.env.NEXT_PUBLIC_BASE_URL}/entrepreneurship`,
    },
    {
      url: `${process.env.NEXT_PUBLIC_BASE_URL}/arts`,
    },
    {
      url: `${process.env.NEXT_PUBLIC_BASE_URL}/science`,
    },
    {
      url: `${process.env.NEXT_PUBLIC_BASE_URL}/philosophy`,
    },
    {
      url: `${process.env.NEXT_PUBLIC_BASE_URL}/media`,
    },
    {
      url: `${process.env.NEXT_PUBLIC_BASE_URL}/contact`,
    },
  ];
}
