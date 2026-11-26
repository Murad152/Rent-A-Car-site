import bmwF10 from "../assets/carlist/bmw-5-series-2015-rent-azerbaijan.avif";
import bmwG30 from "../assets/carlist/bmw-5-series-2017-rent-azerbaijan.avif";
import bmwG30rest from "../assets/carlist/bmw-5-series-2022-rent-azerbaijan.avif";
import accent from "../assets/carlist/hyundai-accent-2020-2022-rent-azerbaijan.avif";
import elantra from "../assets/carlist/hyundai-elantra-2015-rent-azerbaijan.avif";
import economy from "../assets/categories/hyundai-elantra-2020-rent-azerbaijan.avif";
import medium from "../assets/categories/hyundai-sonata-2022-rent-azerbaijan.avif";
import buisnes from "../assets/categories/bmw-5-series-2022-rent-azerbaijan.avif";
import crossover from "../assets/categories/hyundai-creta-2022-rent-azerbaijan.avif";
import luxury from "../assets/categories/land-rover-rangerover-2020-rent-azerbaijan.avif"
import suv from "../assets/categories/toyota-prado-2018-rent-azerbaijan.avif"
import minivan from "../assets/categories/hyundai-staria-2023-rent-azerbaijan.avif"

export const carlistcategory = [
  {
    category: "all",
  },
  {
    category: "economy",
    price: 60,
    image: economy,
  },
  {
    category: "comfort",
    price: 80,
    image: medium,
  },
  {
    category: "business",
    price: 130,
    image: buisnes,
  },
  {
    category: "suv",
    price: 110,
    image: suv,
  },
  {
    category: "luxury",
    price: 250,
    image: luxury,
  },
  {
    category: "7-seater",
    price: 250,
    image: minivan,
  },
];
export const cars = [
  {
    category: "Business",
    year: 2022,
    price: 250,
    image: bmwG30rest,
    title: "BMW 5 Series 2022",
  },
  {
    category: "Business",
    year: 2017,
    price: 120,
    image: bmwG30,
    title: "BMW 5 Series 2017",
  },
  {
    category: "Business",
    year: 2015,
    price: 80,
    image: bmwF10,
    title: "BMW 5 Series 2015",
  },
  {
    category: "Economy",
    year: 2020,
    price: 80,
    image: accent,
    title: "Hyundai Accent 2020",
  },
  {
    category: "Economy",
    year: 2015,
    price: 60,
    image: elantra,
    title: "Hyundai Elantra 2015",
  },
];
