import React, { useState, useEffect } from "react";
import Layout from "../../Components/layout/Layout";
import { useParams } from "react-router-dom";
import axios from "axios";
import { ProductUrl } from "../../Api/EndPoint";
import ProductCard from "../../Components/product/ProductCard";
import Loading from "../../Components/loading/Loading";

function ProductDetail() {
  const { productId } = useParams();
  const [product, setProduct] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    setIsLoading(true);
    axios
      .get(`${ProductUrl}/products/${productId}`)
      .then((res) => {
        setProduct(res.data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setIsLoading(false);
      });
  }, [productId]);

  return (
    <Layout>
      {isLoading ? (
        <Loading />
      ) : (
        product?.id && (
            <ProductCard product={product} flex={true} renderDesc={true}
            renderAdd={true}
            />
        )
      )}
    </Layout>
  );
}

export default ProductDetail;
