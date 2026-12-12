import React from "react";
import Layout from "../../Components/layout/Layout";
import CarouselEffect from "../../Components/Carousel/CarouselEffect";
import Category from "../../Components/category/Category";
import Product from "../../Components/product/Product";
function Landing() {
  return (
    <Layout>
      <CarouselEffect />
      <Category />
      <Product />
    </Layout>
  );
}

export default Landing;
