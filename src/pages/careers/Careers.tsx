import { useEffect, useState } from "react";
import { PageBanner, BannerPropType } from "../../components/banner";
import { HeadSectionType, JobDescType } from ".";
import JobBox from "./JobBox";
import { Link } from "react-router-dom";
import Service from "../../config/service";
import careersData from "../../data/careers.json";

interface TreeItemType {
  icon?: string;
  head: string;
  body: string;
}

interface CareersData {
  banner: BannerPropType;
  headSection: HeadSectionType;
  campusRecruitment: {
    title: string;
    location: string;
    jobType: string;
    qualification: string;
    registerUrl: string;
    testUrl: string;
    note: string;
  };
  treeData: TreeItemType[];
  equalOpportunity: {
    title: string;
    body: string;
    image?: string;
  };
}

interface CareersProps {
  previewData?: CareersData;
  onSectionClick?: (sectionId: string) => void;
}

function Careers({ previewData, onSectionClick }: CareersProps) {
  const [job, setJob] = useState<JobDescType[]>([]);

  const fetchJob = async () => {
    try {
      const response = await Service.getJob();
      const jobList = response.map((jobItem) => ({
        ...jobItem,
      }));
      setJob(jobList);
    } catch (error) {
      console.error("Error fetching job listings", error);
    }
  };

  useEffect(() => {
    document.title = "Careers - Whiteboard";
    fetchJob();
  }, []);

  const data = previewData || careersData;
  const isEditMode = !!onSectionClick;

  const handleClick = (e: React.MouseEvent, sectionId: string) => {
    if (isEditMode && onSectionClick) {
      e.stopPropagation();
      e.preventDefault();
      onSectionClick(sectionId);
    }
  };

  const getEditClass = () => {
    return isEditMode
      ? "relative cursor-pointer hover:ring-4 hover:ring-blue-500 hover:ring-opacity-50 transition-all duration-200 rounded-md"
      : "";
  };

  return (
    <>
      <div
        className={getEditClass()}
        onClick={(e) => handleClick(e, "banner")}
      >
        <PageBanner {...data.banner} />
      </div>

      <div className="mx-auto my-16 lg:max-w-screen-lg xl:max-w-screen-xl px-4">
        <section className="rounded-3xl border-2 p-4 grid sm:grid-cols-1 lg:grid-cols-[60%_40%] gap-4 shadow-md bg-white">
           <div 
            className={`order-2 m-4 max-md:order-1 p-2 rounded ${getEditClass()}`}
            onClick={(e) => handleClick(e, "tagline")}
          >
            <div className="bg-[#6abd45] rounded-xl flex flex-col justify-center w-full h-full shadow-2xl p-8">
              {data.headSection.tagline?.map((tag: string, index: number) => (
                <h1 key={index} className="pb-4 text-2xl text-white font-semibold" dangerouslySetInnerHTML={{ __html: tag }} />
              ))}
            </div>
          </div>
          <div 
            className={`order-1 m-4 leading-loose my-auto max-md:order-2 p-2 rounded ${getEditClass()}`}
            onClick={(e) => handleClick(e, "headSection")}
          >
            <div className="text-3xl font-bold my-2 text-[#6abd45]" dangerouslySetInnerHTML={{ __html: data.headSection.title }} />
            {data.headSection.description?.map((desc: string, index: number) => (
              <p 
                key={index} 
                className="text-lg leading-relaxed text-justify mb-4"
                dangerouslySetInnerHTML={{ __html: desc }}
              />
            ))}
          </div>

         
        </section>
      </div>

      <div className="bg-gray-100 py-12">
        <div className="mx-auto lg:max-w-screen-lg xl:max-w-screen-xl px-4">
          <div className="my-2 text-4xl font-semibold text-black px-2">
            Current Openings
          </div>
          <section className="grid grid-cols-1 p-2 mt-3 gap-y-5 gap-x-10 md:grid-cols-2">
            {job.length > 0 ? (
              job
                .filter((j) => j.status)
                .map((jobItem, index) => <JobBox key={index} {...jobItem} />)
            ) : (
              <p className="my-2 mt-3 text-lg text-black">
                No openings at the moment
              </p>
            )}
          </section>

          <div 
            className={`my-2 mt-12 px-2 p-2 rounded ${getEditClass()}`}
            onClick={(e) => handleClick(e, "campusRecruitment")}
          >
            <div className="text-4xl font-semibold text-black">
              Campus Recruitment
            </div>
            <section className="grid grid-cols-1 mt-6 gap-y-5 gap-x-10 md:grid-cols-2">
              <div className="bg-white border-2 shadow-md rounded-3xl drop-shadow-md">
                <div className="p-3 m-5">
                  <div className="text-[#6abd45] text-2xl font-semibold" dangerouslySetInnerHTML={{ __html: data.campusRecruitment.title }} />
                  <div className="my-2">
                    <div className="text-lg text-gray-700">
                      {data.campusRecruitment.location}
                    </div>
                    <div className="text-lg text-gray-700">
                      {data.campusRecruitment.jobType}
                    </div>
                    <div className="text-lg text-gray-700">
                      {data.campusRecruitment.qualification}
                    </div>
                  </div>
                  <div className="flex flex-col flex-wrap mt-5 mb-0 md:flex-row justify-evenly">
                    <Link
                      to={data.campusRecruitment.registerUrl}
                      target="_blank"
                      className="border-2 rounded-full border-black border-opacity-50 text-center opacity-80 text-base px-5 py-2 hover:bg-[#6abd45] hover:text-white hover:border-white hover:shadow-lg"
                    >
                      Register ➤
                    </Link>
                    <Link
                      to={data.campusRecruitment.testUrl}
                      target="_blank"
                      className="border-2 text-center rounded-full max-md:mt-5 border-black border-opacity-50 opacity-80 text-base px-5 py-2 hover:bg-[#6abd45] hover:text-white hover:border-white hover:shadow-lg"
                    >
                      Test ➤
                    </Link>
                  </div>
                </div>
              </div>
            </section>
            <div className="my-4 text-lg text-gray-600 font-normal" dangerouslySetInnerHTML={{ __html: data.campusRecruitment.note }} />
          </div>
        </div>
      </div>

      <div 
        className={`py-12 bg-white ${getEditClass()}`}
        onClick={(e) => handleClick(e, "treeData")}
      >
        <div className="mx-auto lg:max-w-screen-lg xl:max-w-screen-xl px-4">
          <div className="my-2 text-4xl font-semibold text-black mb-6">
            We continue to attract and retain the best talent because of
          </div>
          <section className="grid grid-cols-1 p-2 mt-3 gap-y-5 gap-x-10 md:grid-cols-2">
            {data.treeData.map((item, index) => (
              <div
                key={index}
                className="bg-white border-2 shadow-md rounded-3xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 text-2xl font-semibold text-black mb-4">
                    {item.icon && <img src={item.icon} alt="icon" className="w-10 h-10 object-contain" />}
                    <span dangerouslySetInnerHTML={{ __html: item.head }} />
                  </div>
                  <div className="text-gray-600 text-lg leading-relaxed" dangerouslySetInnerHTML={{ __html: item.body }} />
                </div>
              </div>
            ))}
          </section>
        </div>
      </div>

      <div 
        className={`bg-gray-100 py-12 ${getEditClass()}`}
        onClick={(e) => handleClick(e, "equalOpportunity")}
      >
        <div className="mx-auto lg:max-w-screen-lg xl:max-w-screen-xl px-4">
          <section className="p-2 grid sm:grid-cols-1 lg:grid-cols-[65%_35%] gap-8 items-center bg-white rounded-3xl shadow border">
            {data.equalOpportunity.image && (
              <div className="order-2 flex items-center justify-center p-4">
                <img
                  src={data.equalOpportunity.image}
                  alt="Equal Opportunity"
                  className="max-h-60 object-contain rounded-xl"
                />
              </div>
            )}
            <div className="flex order-1 flex-col justify-center p-4">
              <div className="text-[#6abd45] text-3xl font-semibold mb-4" dangerouslySetInnerHTML={{ __html: data.equalOpportunity.title }} />
              <div className="text-lg text-justify text-gray-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: data.equalOpportunity.body }} />
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

export default Careers;
