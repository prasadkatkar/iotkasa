export function ProductIteam() {
  const products = [
    {
      img: "bed.png",
      title: "BEDS & BEDSIDES",
    },
    {
      img: "dinning table.png",
      title: "DINING TABLES & CHAIRS",
    },
    {
      img: "sofa.png",
      title: "SOFAS",
    },
    {
      img: "chair.png",
      title: "CHAIRS",
    },
  ];

  return (
    <div className="flex w-full min-h-screen items-start flex-wrap gap-3 p-4">
      {products.map((p) => {
        return <SingleProductItem img={p.img} title={p.title} />;
      })}
    </div>
  );
}

export function SingleProductItem(props) {
  return (
    <div className="flex flex-col items-center">
      <img src={props.img} alt="" className="" />
      <div className="bg-gray-100 p-4 shadow-2xl w-[70%] -translate-y-1/2  text-center border-2 flex flex-col items-center">
        <h4 className="font-semibold">{props.title}</h4>
        <img src="Group.png" className="mt-2 w-1/2" />
      </div>
    </div>
  );
}
