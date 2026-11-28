import Image from "next/image";

const Logo = () => {
  return (
    <Image
      className="logo"
      src="/favicon.ico"
      alt="Picture of the author"
      width={100}
      height={100}
    />
  );
};

export default Logo;
