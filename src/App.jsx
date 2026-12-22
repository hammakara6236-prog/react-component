import CourseCard from './components/CourseCard';
import Header from './components/Header';
function App() {
  return (
    <div className="w-full min-h-screen flex justify-center items-center bg-amber-50">
      <div className="w-10/12 mx-auto ">
        {/* header */}
        <Header />
        {/* course list */}
        <div className="mt-5 grid grid-cols-2 p-3 gap-6">
          {/*  course card*/}
          {/* props */}
          <CourseCard
            title="HTML CSS JAVASCRIPT"
            desc="Learning web design!"
            price="39"
            image="https://cloudfront.net"
          />
          <CourseCard
            title="RESPONSIVE WEB DESIGN"
            desc="Master HTML5, CSS3, and mobile-first layouts."
            price="49"
            image="https://openlibrary.org"
          />
          <CourseCard
            title="PRINCIPLES OF WEB DESIGN"
            desc="Understand UI/UX, typography, and site architecture."
            price="45"
            image="https://openlibrary.org"
          />
          <CourseCard
            title="JAVASCRIPT & JQUERY"
            desc="Interactive front-end web development."
            price="55"
            image="https://openlibrary.org"
          />
        </div>
      </div>
    </div>
  );
}
export default App;
