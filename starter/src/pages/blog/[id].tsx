import type { GetStaticPaths, GetStaticProps, NextPage } from "next";
import Head from "next/head";
import PageTitle from "../../components/PageTitle";
import { BlogType } from "../index";
import RelatedBlogs from "../../components/RelatedBlogs";

interface BlogDetailProps {
  blog: BlogType;
  relatedBlogs: BlogType[];
}

const BlogDetail: NextPage<BlogDetailProps> = ({ blog, relatedBlogs }) => {
  if (!blog) {
    return <div>Blog not found</div>;
  } // console.log(blog, "IMA NESTO");

  return (
    <>
      <Head>
        <title>Store - {blog.title}</title>
        <meta name="description" content={blog.first_content} />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <PageTitle title="Blog Details" />
      <section className="bg0 p-t-52 p-b-20">
        <div className="container">
          <div className="row">
            <div className="col-md-8 col-lg-9 p-b-80">
              <div className="p-r-45 p-r-0-lg">
                <div className="wrap-pic-w how-pos5-parent">
                  <img src={blog.img} alt={blog.title} />
                </div>
                <div className="p-t-32">
                  <span className="flex-w align-items-center flex-m stext-111 cl2 p-b-19">
                    <span className="flex-c-m mr-3 bor7 p-lr-15 trans-04">
                      {blog.category}
                    </span>
                    <span>
                      <span className="cl4">By</span> {blog.author}
                      <span className="cl12 m-l-4 m-r-6">|</span>
                    </span>
                    <h1>{blog.title}</h1> <span>{blog.date}</span>
                  </span>
                  <h4 className="ltext-109 cl2 p-b-28">{blog.title}</h4>
                  <p className="stext-117 cl6 p-b-26">{blog.first_content}</p>
                  <p className="stext-117 cl6 p-b-26">{blog.second_content}</p>
                </div>
              </div>
            </div>
            <div className="col-md-4 col-lg-3 p-b-80">
              <div className="side-menu">
                <h1>Related Blogs</h1>
                {relatedBlogs.map((blog) => {
                  return (
                    <div key={blog.id}>
                      <RelatedBlogs randomBlog={blog} />;
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
  const res = await fetch("http://localhost:5001/blogs");
  const blogs: BlogType[] = await res.json();

  const paths = blogs?.map((blog) => ({
    params: { id: blog.id },
  }));

  return {
    paths: paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  let blog = {};
  if (params) {
    const res = await fetch(`http://localhost:5001/blogs/${params.id}`);
    blog = await res.json();
  }

  const randomBlogRes = await fetch(
    `http://localhost:5001/blogs?_start=$%7BrandomNo%7D&_limit=3`
  );
  const randomBlogsData = await randomBlogRes.json();

  return {
    props: {
      blog: blog,
      relatedBlogs: randomBlogsData,
    },
  };
};

export default BlogDetail;
