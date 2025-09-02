import type { GetServerSideProps, NextPage } from "next";
import Head from "next/head";
import PageTitle from "../components/PageTitle";
import ProductItem from "../components/ProductItem";
import FeaturedBlogs from "../components/FeaturedBlogs";
import { BlogType } from ".";
import { ProductType } from "./shop";

interface Props {
  blogsData: BlogType[];
  productData: ProductType[];
  searchQuery: string;
}

const Search: NextPage<Props> = ({ blogsData, productData, searchQuery }) => {
  return (
    <>
      <Head>
        <title>Search Results for {`"${searchQuery}"`}</title>
        <meta name="description" content="Search results" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <PageTitle title={`Search Results for "${searchQuery}"`} />

      <div className="bg0 m-t-23 p-b-140 mt-5">
        <div className="container">
          <h2 className="mb-5">Blogs</h2>
          <div className="row isotope-grid">
            {<FeaturedBlogs blogsData={blogsData} />}
          </div>

          <h2 className="mb-5">Products</h2>
          <div className="row isotope-grid">
            {productData.map((product) => (
              <ProductItem key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const searchQuery = context.query.query?.toString() || "";

  const blogsRes = await fetch("http://localhost:5001/blogs");
  const blogsData: BlogType[] = await blogsRes.json();

  const productRes = await fetch("http://localhost:5001/products");
  const productData: ProductType[] = await productRes.json();

  const filteredBlogs = searchQuery
    ? blogsData.filter((blog) =>
        blog.title.toLocaleLowerCase().includes(searchQuery.toLocaleLowerCase())
      )
    : blogsData;

  const filteredProducts = searchQuery
    ? productData.filter((product) =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : productData;

  return {
    props: {
      blogsData: filteredBlogs,
      productData: filteredProducts,
      searchQuery,
    },
  };
};

export default Search;
