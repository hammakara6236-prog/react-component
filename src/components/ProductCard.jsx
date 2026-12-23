function ProductCard({ product }) {
  console.log(product);
  return (
    <article className="group relative overflow-hidden rounded-xl bg-white shadow-xs ring-1 ring-gray-200 transition-shadow hover:shadow-lg has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-indigo-600">
      <div className="bg-gray-100">
        <img alt="" src={product.image} className="aspect-square w-full object-cover" />
      </div>
      <div className="p-4">
        <h3 className="text-sm font-medium text-gray-900">
          <a href="#" className="after:absolute after:inset-0 focus-visible:outline-none">
            {product.title}
          </a>
        </h3>
        <div className="mt-2 flex items-center gap-2">
          <div className="flex -space-x-1" aria-hidden="true">
            {product.colors.map((color, index) => (
              <span
                key={index}
                style={{ backgroundColor: color }}
                className="size-4 rounded-full  ring-1 ring-gray-950/15"
              ></span>
            ))}
          </div>
          <p className="text-sm text-gray-600">{product.colors.length} colors</p>
        </div>
        <p className="mt-2 text-base font-semibold text-gray-900">${product.price}</p>
      </div>
    </article>
  );
}

export default ProductCard;
