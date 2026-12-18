
import { useEffect } from "react";
import { PageBanner, BannerPropType } from "../../components/banner";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const banner: BannerPropType = {
  header: "Gallery",
  image:
    "https://res.cloudinary.com/dp7yxzrgw/image/upload/v1753686686/manage/gall_rr1yxc.jpg",
};

const galleryCategories = [
  {
    src: "/assets/Tekla.jpg",
    title: "Structural Steel Detailing Projects",
    department: "STRUCTURAL",
  },
  {
    src: "/assets/pembIMG.jpg",
    title: "PEMB Designing and Detailing Projects",
    department: "PEMB",
  },
];

function Gallery() {
  useEffect(() => {
    document.title = "Gallery - Whiteboard Tech";
  }, []);

  const navigate = useNavigate();

  const handleCategoryClick = (department: string) => {
    navigate(`/our-firm/gallery/images?department=${department}`);
  };

  return (
    <div>
      <PageBanner {...banner} />
      <section className="px-5 py-10">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {galleryCategories.map((category, index) => (
              <motion.div
                key={category.department}
                className="relative"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <button
                  type="button"
                  className="group relative block w-full overflow-hidden rounded-lg"
                  onClick={() => handleCategoryClick(category.department)}
                >
                  <img
                    src={category.src}
                    alt={category.title}
                    loading="eager"
                    decoding="async"
                    className="aspect-[1.5] w-full object-cover"
                  />
                  <span className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/60 p-4 text-center text-2xl font-bold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 md:text-4xl">
                    {category.title}
                  </span>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      
    </div>
  );
}

export default Gallery;
