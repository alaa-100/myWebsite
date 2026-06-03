function ErrorPage(){
  return (
    <section className="min-h-screen">
      <div className="py-20 px-4 mx-auto max-w-screen-xl lg:py-16 lg:px-6">
        <div className="mx-auto max-w-screen-sm text-center">
          <h1 className="mb-4 text-7xl lg:text-9xl tracking-tight font-extrabold text-(--btn1)">
            404
          </h1>
          <p className="mb-4 text-2xl lg:text-4xl tracking-tight font-bold">
            Something's missing.
          </p>
          <p className="mb-4 text-lg font-light text-(--txt1)">
            Sorry, I can't find that page. You'll find lots of information on
            the home page.{" "}
          </p>
          <a
            href="/"
            className="inline-flex bg-(--btn1) hover:bg-(--btn2) font-medium rounded-lg text-sm px-5 py-2.5 text-center my-4"
          >
            Back to Homepage
          </a>
        </div>
      </div>
    </section>
  );
};

export default ErrorPage;