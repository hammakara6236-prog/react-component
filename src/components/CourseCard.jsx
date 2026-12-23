function CourseCard({ title, desc, price, image }) {
  return (
    <div>
      <div
        className="flex h-52 w-full border border-amber-300 shadow-sm
      hover:shadow-lg rounded-md p-4 transform hover:scale-105 duration-300 transition-all"
      >
        <img src={image} alt="" className="h-full w-1/2" />
        <div className="space-y-6 text-center w-1/2">
          <h2>{title}</h2>
          <p>{desc}</p>
          <span className="text-red-600">$ {price}</span>
        </div>
      </div>
    </div>
  );
}
export default CourseCard;
