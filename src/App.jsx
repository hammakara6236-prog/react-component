import PicCat from './assets/p1.png';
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
          <div className="flex h-52 w-full border border-amber-300 shadow-sm rounded-md p-4 transform hover:scale-105 duration-300 transition-all">
            <img src={PicCat} alt="" className="h-full w-1/2" />
            <div className="space-y-6 text-center w-1/2">
              <h2>title</h2>
              <p>description</p>
              <span>price</span>
            </div>
          </div>

          {/*  course card*/}
          <div className="flex h-52 w-full border border-amber-300 shadow-sm rounded-md p-4">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSICmPX7HVrXVG2gS_IWLY_caJf42RHkS3GgaBlU_cUAQ&s=10"
              alt=""
              className="h-full w-1/2"
            />

            <div className="space-y-6 text-center w-1/2">
              <h2>title</h2>
              <p>description</p>
              <span>price</span>
            </div>
          </div>

          {/*  course card*/}
          <div className="flex h-52 w-full border border-amber-300 shadow-sm rounded-md p-4">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSICmPX7HVrXVG2gS_IWLY_caJf42RHkS3GgaBlU_cUAQ&s=10"
              alt=""
              className="h-full w-1/2"
            />

            <div className="space-y-6 text-center w-1/2">
              <h2>title</h2>
              <p>description</p>
              <span>price</span>
            </div>
          </div>

          {/*  course card*/}
          <div className="flex h-52 w-full border border-amber-300 shadow-sm rounded-md p-4">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSICmPX7HVrXVG2gS_IWLY_caJf42RHkS3GgaBlU_cUAQ&s=10"
              alt=""
              className="h-full w-1/2"
            />

            <div className="space-y-6 text-center w-1/2">
              <h2>title</h2>
              <p>description</p>
              <span>price</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default App;
