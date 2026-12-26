
import Image from "next/image";
import bannerImg from "../../assets/hero_img.jpg";

const Banner = () => {
  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-slate-100 rounded-3xl p-6 md:p-12">

        {/* Banner Content */}
        <div className="space-y-6 text-center md:text-left">
          <h2 className="font-bold text-4xl md:text-5xl lg:text-6xl leading-tight text-slate-800">
            Books to freshen up
            <br className="hidden md:block" />
            your bookshelf
          </h2>

          <p className="text-slate-600 text-base md:text-lg">
            Discover your next favorite book and make every reading moment special.
          </p>

          <button className="btn btn-success btn-lg rounded-xl">
            View the List
          </button>
        </div>

        {/* Banner Image */}
        <div className="flex justify-center">
          <Image
            src={bannerImg}
            alt="A collection of books"
            priority
            className="w-full max-w-md h-auto object-contain"
          />
        </div>

      </div>
    </section>
  );
};

export default Banner;
