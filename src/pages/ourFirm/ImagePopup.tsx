import React, { useCallback, useState, useEffect } from "react";
import { Dialog } from "@headlessui/react";
import ReactPlayer from "react-player";
import Service from "../../config/service";
import { optimizeCloudinaryImage } from "../../utils/optimizeCloudinaryImage";

interface ImageModalProps {
  projectID: string;
  onClose: () => void;
  imageList: string[];
  title: string;
  description: string;
  location: string;
  softwareUsed: string;
  projectType: string;
  ProjectStatus: string;
  initialIndex: number;
}

interface GalleryItem {
  type: "image" | "video";
  url: string;
}

interface GalleryImageData {
  title: string;
  description: string;
  type: string;
  otherType: string;
  items: GalleryItem[];
  department: string;
  projectLocation: string;
  technologyUsed: string;
  designingSoftware: string;
  projectStatus: string;
  softwareUsed: string;
}

export const ImageModal: React.FC<ImageModalProps> = ({
  projectID,
  onClose,
  imageList,
  title,
  description,
  location,
  softwareUsed,
  projectType,
  ProjectStatus,
}) => {
  const [imageData, setImageData] = useState<GalleryImageData>({
    title: title || "Untitled Project",
    description: description || "No Scope available",
    type: projectType || "Not specified",
    otherType: "Not specified",
    items: imageList.filter(Boolean).map((url) => ({
      type: "image",
      url: optimizeCloudinaryImage(url, 1600),
    })),
    department: "Not specified",
    projectLocation: location || "Not specified",
    technologyUsed: softwareUsed || "Not specified",
    designingSoftware: "Not specified",
    projectStatus: ProjectStatus || "Not specified",
    softwareUsed: softwareUsed || "Not specified",
  });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<"next" | "prev" | null>(
    null
  );

  interface GalleryFile {
    secureUrl?: string;
  }
  interface GalleryResponse {
    images?: GalleryFile[] | string[] | GalleryFile | string;
    projectTitle?: string;
    title?: string;
    description?: string;
    department?: string;
    location?: string;
    projectLocation?: string;
    technologyused?: string;
    technologyUsed?: string;
    otherType?: string;
    designingSoftware?: string;
    link?: string;
    status?: string;
    ProjectStatus?: string;
    softwareUsed?: string;
    type?: string;
  }

  useEffect(() => {
    let isCurrentProject = true;

    setImageData({
      title: title || "Untitled Project",
      description: description || "No Scope available",
      type: projectType || "Not specified",
      otherType: "Not specified",
      items: imageList.filter(Boolean).map((url) => ({
        type: "image",
        url: optimizeCloudinaryImage(url, 1600),
      })),
      department: "Not specified",
      projectLocation: location || "Not specified",
      technologyUsed: softwareUsed || "Not specified",
      designingSoftware: "Not specified",
      projectStatus: ProjectStatus || "Not specified",
      softwareUsed: softwareUsed || "Not specified",
    });
    setCurrentIndex(0);

    const fetchImageData = async () => {
      try {
        const response: GalleryResponse = await Service.getGalleryProjectById(
          projectID
        );

        const responseImages = Array.isArray(response.images)
          ? response.images
          : response.images
          ? [response.images]
          : [];
        const images = responseImages
          .map((image) =>
            typeof image === "string" ? image : image.secureUrl || ""
          )
          .filter(Boolean);
        const carouselItems: GalleryItem[] = (
          images.length > 0 ? images : imageList
        )
          .filter(Boolean)
          .map((url) => ({
            type: "image",
            url: optimizeCloudinaryImage(url, 1600),
          }));

        if (response.link) {
          carouselItems.push({ type: "video", url: response.link });
        }

        if (!isCurrentProject) return;

        setImageData({
          title: response.projectTitle || response.title || "Untitled Project",
          description: response.description || "No Scope available",
          type: response.type || "Not specified",
          otherType: response.otherType || "Not specified",
          items: carouselItems,
          department: response.department || "Not specified",
          projectLocation:
            response.location || response.projectLocation || "Not specified",
          technologyUsed:
            response.technologyused || response.technologyUsed || "Not specified",
          designingSoftware: response.designingSoftware || "Not specified",
          projectStatus:
            response.status || response.ProjectStatus || "Not specified",
          softwareUsed: response.softwareUsed || "Not specified",
        });
        setCurrentIndex(0);
      } catch (error) {
        if (isCurrentProject) {
          console.error("Failed to load gallery project details:", error);
        }
      }
    };

    if (projectID) void fetchImageData();

    return () => {
      isCurrentProject = false;
    };
  }, [
    projectID,
    imageList,
    title,
    description,
    location,
    softwareUsed,
    projectType,
    ProjectStatus,
  ]);

  const nextImage = useCallback(() => {
    const itemCount = imageData.items.length;
    if (itemCount > 0) {
      setSlideDirection("next");
      setCurrentIndex((prev) => (prev + 1) % itemCount);
    }
  }, [imageData.items.length]);

  const prevImage = () => {
    const itemCount = imageData.items.length;
    if (itemCount > 0) {
      setSlideDirection("prev");
      setCurrentIndex(
        (prev) => (prev - 1 + itemCount) % itemCount
      );
    }
  };

  const isCurrentVideo = imageData.items[currentIndex]?.type === "video";

  // Automatic slide every 3 seconds
  useEffect(() => {
    if (imageData.items.length > 1 && !isCurrentVideo) {
      const interval = setInterval(() => {
        nextImage();
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [imageData.items.length, currentIndex, isCurrentVideo, nextImage]);

  return (
    <Dialog
      open={!!projectID}
      onClose={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-lg  overflow-auto"
    >
      <Dialog.Panel className="relative flex flex-col w-[90%] md:w-[60%]  bg-white rounded-2xl shadow-2xl overflow-auto">
        {imageData.items.length > 0 ? (
          <div className="flex flex-col md:flex-col md:space-x-8 max-md:h-[95vh] md:overflow-hidden ">
            {/* Image Viewer */}
            <div className="relative flex items-center justify-center p-5 bg-gray-100 md:w-full overflow-hidden">
              {imageData.items[currentIndex].type === 'image' ? (
                <img
                  src={imageData.items[currentIndex].url}
                  alt={`Project image ${currentIndex + 1}`}
                  className={`w-full h-[55vh] object-contain rounded-lg shadow-md transition-transform duration-2000 ease-in-out ${
                    slideDirection === "next"
                      ? "animate-slide-in-right"
                      : slideDirection === "prev"
                      ? "animate-slide-in-left"
                      : ""
                  }`}
                  key={currentIndex}
                />
              ) : (
                <div
                  className={`w-full h-[55vh] flex justify-center bg-black rounded-lg shadow-md transition-transform duration-2000 ease-in-out overflow-hidden ${
                    slideDirection === "next"
                      ? "animate-slide-in-right"
                      : slideDirection === "prev"
                      ? "animate-slide-in-left"
                      : ""
                  }`}
                  key={currentIndex}
                >
                  <ReactPlayer
                    src={imageData.items[currentIndex].url}
                    width="100%"
                    height="100%"
                    playing={true}
                    controls={true}
                    onEnded={nextImage}
                  />
                </div>
              )}
              <style>
                {`
                  @keyframes slide-in-right {
                    from {
                      transform: translateX(100%);
                      opacity: 0;
                    }
                    to {
                      transform: translateX(0);
                      opacity: 1;
                    }
                  }
                  @keyframes slide-in-left {
                    from {
                      transform: translateX(-100%);
                      opacity: 0;
                    }
                    to {
                      transform: translateX(0);
                      opacity: 1;
                    }
                  }
                  .animate-slide-in-right {
                    animation: slide-in-right 2s ease-in-out;
                  }
                  .animate-slide-in-left {
                    animation: slide-in-left 2s ease-in-out;
                  }
                `}
              </style>
              {imageData.items.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    aria-label="Previous"
                    className="absolute p-3 text-3xl -translate-y-1/2 bg-white rounded-full shadow-md left-3 top-1/2"
                  >
                    ‹
                  </button>
                  <button
                    onClick={nextImage}
                    aria-label="Next"
                    className="absolute p-3 text-3xl -translate-y-1/2 bg-white rounded-full shadow-md right-3 top-1/2"
                  >
                    ›
                  </button>
                </>
              )}
            </div>

            {/* Project Details */}
            <div className="p-6 md:w-11/12">
              <h2 className="mb-4 text-3xl font-bold text-green-700 whitespace-normal break-words">
                {imageData.title.toUpperCase()}
              </h2>
              {/* <p className="mb-4 text-gray-700 whitespace-normal break-words">
                {imageData.scope.toUpperCase()}
              </p> */}

              <div className="space-y-3 text-sm text-gray-600">
                <div>
                  <span className="font-semibold text-green-600">
                    LOCATION:
                  </span>{" "}
                  {imageData.projectLocation.toUpperCase()}
                </div>
                <div>
                  <span className="font-semibold text-green-600">SCOPE:</span>{" "}
                  {imageData.description.toUpperCase()}
                </div>
                {imageData.type === "OTHER" ? (
                  <div>
                    <span className="font-semibold text-green-600">
                      PROJECT TYPE:
                    </span>{" "}
                    {imageData.otherType.toUpperCase()}
                  </div>
                ) : (
                  <div>
                    <span className="font-semibold text-green-600">
                    PROJECT TYPE:
                    </span>{" "}
                    {imageData.type.toUpperCase()}
                  </div>
                )}
                <div>
                  <span className="font-semibold text-green-600">STATUS:</span>{" "}
                  {imageData.projectStatus.toUpperCase()}.
                </div>
                {imageData.designingSoftware === "null" || "" ? null : (
                  <div>
                    <span className="font-semibold text-green-600">
                      DESIGNING SOFTWARE:
                    </span>{" "}
                    {imageData.designingSoftware.toUpperCase()}
                  </div>
                )}
                <div>
                  <span className="font-semibold text-green-600">
                    DETAILING SOFTWARE:
                  </span>{" "}
                  {imageData.technologyUsed.toUpperCase()}
                </div>
              </div>

              <button
                onClick={onClose}
                className="px-6 py-2 mt-6 text-white bg-green-600 rounded-lg hover:bg-green-700"
              >
                CLOSE
              </button>
            </div>
          </div>
        ) : (
          <p className="p-10 italic text-center text-gray-500">
            No images available
          </p>
        )}
      </Dialog.Panel>
    </Dialog>
  );
};
