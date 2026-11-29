import Image from "next/image";

const MyImageCompnt = () => {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <div>
      <Image
        src={`${basePath}/todo.webp`}
        alt=""
        width="500"
        height={300}
        priority={true}
      />
    </div>
  );
};

export default MyImageCompnt;
