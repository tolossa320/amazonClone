import React from "react";
import { categoryInfos } from "./categoryFullInfo";
import CategoryCard from "./CategoryCard";
import classes from "./category.module.css";
function Category() {
  return (
    <section className={classes.Category_container}>
      {categoryInfos.map((infos, index) => {
      
        return <CategoryCard key={index} data={infos} />;
        console.log(infos);
      })}
    </section>
  );
}

export default Category;
