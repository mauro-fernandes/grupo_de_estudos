import Image from "next/image";

const Logo = () => {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <Image
      className="logo"
      src={`${basePath}/favicon.ico`}
      alt="Picture of the author"
      width={100}
      height={100}
    />
  );
};

export default Logo;
