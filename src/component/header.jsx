export function Header() {
  return (
    <div>
      <div className="flex">
        <img
          src="logo-nav.png"
          className="w-[96px] h-[44px] ml-[27px] mt-[17px]"
        />
        <ul className="flex ml-[85px] gap-4 mt-[45px] cursor-pointer ">
          <li className="hover:underline hover:text-blue-600">Home</li>
          <li className="hover:underline hover:text-blue-600">Product</li>
          <li className="hover:underline hover:text-blue-600">Factory</li>
          <li className="hover:underline hover:text-blue-600">About us</li>
          <li className="hover:underline hover:text-blue-600">Contact us</li>
        </ul>
      </div>
      <img
        src="Mask Group.png"
        className="w-full h-[611px] mt-[9px] object-cover"
      />
    </div>
  );
}
