import { BannerPropType } from "."

function PageBanner(props: BannerPropType) {
  const backgroundImage = props.leftWhiteGradient
    ? `linear-gradient(to right, rgba(255, 255, 255, 0.72) 0%, rgba(255, 255, 255, 0.38) 22%, rgba(255, 255, 255, 0) 48%), url("${props.image}")`
    : `linear-gradient(to left, rgba(0, 0, 0, 0), rgba(250, 250, 250, 0.2)), url("${props.image}")`;

  return (
    <>
      <section className="shadow-inner bg-center bg-no-repeat bg-cover" style={{ backgroundImage, boxShadow: "inset 0 5px 5px rgba(0, 0, 0, 0.5)", }}>
        <div className="w-full h-56 max-md:h-44 lg:max-w-screen-lg xl:max-w-screen-xl px-5 mx-auto">
          <h1 className="md:text-4xl max-md:text-2xl font-medium py-20 text-black" style={{ textShadow: "6px 6px 5px #fff", }}>
            <span className="font-bold md:text-6xl max-md:text-4xl" dangerouslySetInnerHTML={{ __html: props.header.replace(/<\/?p[^>]*>/gi, "") }} />
            {props.subheader && (
              <span className="block" dangerouslySetInnerHTML={{ __html: props.subheader.replace(/<\/?p[^>]*>/gi, "") }} />
            )}
          </h1>
        </div>
      </section>
    </>
  )
}

export default PageBanner;
