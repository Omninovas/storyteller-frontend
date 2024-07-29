type CategoryType = {
  name: string,
  slug: string,
};

export const Category:{[key:string]:CategoryType} = {
  NONE:{
    name: "none",
    slug: "/"
  },
  BLOG: {
    name: "blog",
    slug: "/"
  },
  NEWS: {
    name: "news",
    slug: "/news"
  }
}

export const getCateogry = (cateoryName:string|undefined|null) => {
  const resultCategory = Object.values(Category).find((category)=>category.name === cateoryName);
  if(!resultCategory){
    return Category.NONE;
  }
  return resultCategory;
}