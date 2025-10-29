export function WhyUs() {
  const item = [
    {
      number: "1",
      img: "pencil.png",
      title: "Personalization",
      description: "Just dream it we make it.",
    },
    {
      number: "2",
      img: "ribbon.png",
      title: "Exclusive Extended Warranty",
      description: "A committed assurance towards all our products.",
    },
    {
      number: "3",
      img: "delivery truck.png",
      title: "Delivery Timelines",
      description:
        "We depute strained skilled technician to assemble your dream furniture at your home with utmost care.",
    },
    {
      number: "4",
      img: "design solution.png",
      title: " Design Solutions",
      description:
        "Complete solutions are provided by our team of well-qualified architects and interior designers.",
    },
    {
      number: "5",
      img: "complimentary.png",
      title: "Complimentary Installation",
      description:
        "We provide complimentary installation services and are happy to help you to assemble your furniture.",
    },
  ];
  return (
    <div className="bg-[#9E866A] flex flex-col flex-wrap max-h-[300px] text-white text-wrap">
      <div className="whyUs text-center">
        <h1>WHY US?</h1>
      </div>
      {item.map((i) => {
        return (
          <SingleProductWhyUs
            number={i.number}
            img={i.img}
            title={i.title}
            description={i.description}
          />
        );
      })}
    </div>
  );
}
export function SingleProductWhyUs(props) {
  return (
    <div className="flex p-2">
      <div className="bg-[#FFEED3] w-[20px] h-[20px] rounded-full flex justify-center align">
        <span>{props.number}</span>
      </div>
      <div className="object-contain">
        <img src={props.img} alt="" />
      </div>
      <div>
        <h2 className="font-semibold">{props.title}</h2>
        <p>{props.description}</p>
        <img src="line.png" alt="" />
      </div>
    </div>
  );
}
